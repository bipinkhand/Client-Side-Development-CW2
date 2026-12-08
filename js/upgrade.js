// =====================================================
//  UPGRADE SERVICE  (Contact page, jQuery)
//  1) builds the choices from the lists below
//  2) adds up a live estimate as you pick
//  3) checks the form, then shows a confirmation with a reference number
//  4) saves each request in the browser and lists them under the form
//
//  Part prices are the same as the Workstation page.
// =====================================================

$(function () {

  // ---------- 1) The choices (edit prices here) ----------
  var choices = {
    gpu: [
      { name: "Keep mine",               price: 0 },
      { name: "GeForce RTX 5060 8GB",    price: 419 },
      { name: "GeForce RTX 5070 12GB",   price: 769 },
      { name: "GeForce RTX 5080 16GB",   price: 1659 }
    ],
    ram: [
      { name: "Keep mine",               price: 0 },
      { name: "16GB DDR5-5600",          price: 239 },
      { name: "32GB DDR5-6000",          price: 469 }
    ],
    ssd: [
      { name: "Keep mine",               price: 0 },
      { name: "Add a 1TB NVMe SSD",      price: 139 },
      { name: "Add a 2TB NVMe SSD",      price: 289 }
    ],
    cool: [
      { name: "Keep mine",               price: 0 },
      { name: "240mm liquid cooler",     price: 89 },
      { name: "360mm liquid cooler",     price: 109 }
    ],
    // extras: tick as many as you like
    extras: [
      { name: "Deep clean + fresh thermal paste", price: 39 },
      { name: "Fresh Windows install",            price: 49 }
    ],
    service: [
      { name: "I'll drop it at the workshop",     price: 0 },
      { name: "Collect and return it (UK)",       price: 30 }
    ]
  };

  var FITTING_FEE = 49;               // added once if any new part is fitted
  var SAVE_KEY = "upgradeRequests";   // where requests are saved in the browser

  function money(n) {
    return "£" + n.toLocaleString("en-GB");
  }

  // put the radio buttons / tick boxes into each fieldset
  $(".up-options").each(function () {
    var part = $(this).data("part");
    var type = part === "extras" ? "checkbox" : "radio";
    var html = "";

    $.each(choices[part], function (i, item) {
      var checked = (type === "radio" && i === 0) ? " checked" : "";
      var priceText = item.price > 0 ? "+" + money(item.price) : (type === "radio" && part !== "service" ? "" : "Free");
      html +=
        '<label class="up-choice">' +
          '<input type="' + type + '" name="' + part + '" value="' + i + '"' + checked + '>' +
          '<span class="up-name">' + item.name + '</span>' +
          '<span class="up-price">' + priceText + '</span>' +
        '</label>';
    });

    $(this).html(html);
  });


  // ---------- 2) Live estimate ----------
  // returns the chosen items and the total
  function getEstimate() {
    var items = [];
    var total = 0;
    var newParts = 0;

    $.each(["gpu", "ram", "ssd", "cool"], function (i, part) {
      var item = choices[part][Number($('input[name="' + part + '"]:checked').val())];
      if (item.price > 0) {
        items.push(item);
        total += item.price;
        newParts++;
      }
    });

    $('input[name="extras"]:checked').each(function () {
      var item = choices.extras[Number($(this).val())];
      items.push(item);
      total += item.price;
    });

    if (newParts > 0) {
      items.push({ name: "Fitting and 24h testing", price: FITTING_FEE });
      total += FITTING_FEE;
    }

    var service = choices.service[Number($('input[name="service"]:checked').val())];
    if (items.length > 0 && service.price > 0) {
      items.push(service);
      total += service.price;
    }

    return { items: items, total: total, service: service.name };
  }

  function listHTML(items) {
    var html = "";
    $.each(items, function (i, item) {
      html += "<li><span>" + item.name + "</span><span>" + money(item.price) + "</span></li>";
    });
    return html;
  }

  function showEstimate() {
    var est = getEstimate();
    $("#upTotal").text(money(est.total));
    $("#upList").html(est.items.length ? listHTML(est.items) : '<li class="up-empty">Nothing chosen yet</li>');
  }

  $("#upgradeForm").on("change", "input", showEstimate);
  showEstimate();


  // ---------- 3) Sending the request ----------
  function showMessage(text) {
    $("#upMsg").text(text).hide().fadeIn(250);
  }

  // stops someone typing HTML into the form and it showing as HTML
  function safe(text) {
    return $("<div>").text(text).html();
  }

  $("#upgradeForm").on("submit", function (e) {
    e.preventDefault();

    var $fields = $("#upName, #upEmail, #upPc");
    $fields.removeClass("field-error").attr("aria-invalid", "false");
    $("#upMsg").text("");

    var est = getEstimate();

    // at least one upgrade or extra
    if (est.items.length === 0) {
      showMessage("Please choose at least one upgrade or extra.");
      return;
    }

    // every detail filled in
    var $empty = $fields.filter(function () { return $.trim($(this).val()) === ""; });
    if ($empty.length) {
      $empty.addClass("field-error").attr("aria-invalid", "true");
      $empty.first().trigger("focus");
      showMessage("Please fill in your name, email and current PC.");
      return;
    }

    // email looks right (something@something.something)
    var email = $.trim($("#upEmail").val());
    var at = email.indexOf("@"), dot = email.lastIndexOf(".");
    if (at < 1 || dot < at + 2 || dot === email.length - 1 || email.indexOf(" ") !== -1) {
      $("#upEmail").addClass("field-error").attr("aria-invalid", "true").trigger("focus");
      showMessage("Please enter a valid email address.");
      return;
    }

    // build the request
    var request = {
      ref: "UPG-" + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toLocaleDateString("en-GB"),
      name: $.trim($("#upName").val()),
      email: email,
      pc: $.trim($("#upPc").val()),
      items: est.items,
      total: est.total,
      service: est.service
    };

    saveRequest(request);

    // confirmation with everything they entered
    $("#upDone").hide().html(
      '<div class="up-done">' +
        '<p class="label">REQUEST SENT · ' + request.ref + '</p>' +
        '<h3>Thanks ' + safe(request.name) + '! Your upgrade request is in.</h3>' +
        '<p>We\'ll email <strong>' + safe(request.email) + '</strong> within one working day to confirm the parts and a date.</p>' +
        '<p><strong>Your PC:</strong> ' + safe(request.pc) + '</p>' +
        '<p><strong>Getting your PC to us:</strong> ' + request.service + '</p>' +
        '<ul>' + listHTML(request.items) + '</ul>' +
        '<p class="up-done-total">Estimated total: <strong>' + money(request.total) + '</strong></p>' +
      '</div>'
    ).slideDown(400);

    // reset the form for the next request
    this.reset();
    showEstimate();
    showHistory();
    $("html, body").animate({ scrollTop: $("#upDone").offset().top - 80 }, 400);
  });

  // remove the red border once a field is filled in
  $("#upgradeForm").on("input", ".field-error", function () {
    if ($.trim($(this).val()) !== "") {
      $(this).removeClass("field-error").attr("aria-invalid", "false");
    }
  });


  // ---------- 4) Saved requests ----------
  function getRequests() {
    try {
      return JSON.parse(localStorage.getItem(SAVE_KEY)) || [];
    } catch (err) {
      return [];
    }
  }

  function saveRequest(request) {
    var list = getRequests();
    list.unshift(request);            // newest first
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(list)); } catch (err) {}
  }

  function showHistory() {
    var list = getRequests();
    if (list.length === 0) {
      $("#upHistory").html('<p class="up-small">No requests yet.</p>');
      return;
    }

    var html = "";
    $.each(list, function (i, r) {
      var names = $.map(r.items, function (item) { return item.name; }).join(", ");
      html +=
        '<div class="up-request">' +
          '<div><strong>' + r.ref + '</strong> · ' + r.date + '<br><small>' + safe(names) + '</small></div>' +
          '<span>' + money(r.total) + '</span>' +
        '</div>';
    });
    html += '<button type="button" class="btn btn-outline" id="upClear">Clear my requests</button>';
    $("#upHistory").html(html);
  }

  $("#upHistory").on("click", "#upClear", function () {
    try { localStorage.removeItem(SAVE_KEY); } catch (err) {}
    $("#upDone").slideUp(300);
    showHistory();
  });

  showHistory();
});
