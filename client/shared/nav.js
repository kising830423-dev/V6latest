(function() {
    const products = [
        { category: 'PayPal', items: [
            { label: 'One-Time', src: '/client/components/paypalPayments/oneTimePayment/html/src/recommended/index.html' },
            { label: 'With Vault', src: '/client/components/paypalPayments/oneTimePaymentWithVault/html/src/recommended/index.html' },
            { label: 'Save Payment', src: '/client/components/paypalPayments/savePayment/html/src/index.html' },
            { label: 'Payment Handler', src: '/client/components/paypalPayments/oneTimePayment/html/src/advanced/paymentHandler/index.html' },
            { label: 'Redirect', src: '/client/components/paypalPayments/oneTimePayment/html/src/advanced/redirect/index.html' },
            { label: 'App Switch', src: '/client/components/paypalPayments/oneTimePayment/html/src/advanced/directAppSwitch/index.html' },
            { label: 'Async Validation', src: '/client/components/paypalPayments/oneTimePayment/html/src/advanced/merchantAsyncValidation/index.html' },
            { label: 'Custom Eligibility', src: '/client/components/paypalPayments/oneTimePayment/html/src/advanced/hydrateEligibleMethods/index.html' },
        ]},
        { category: 'Card Fields', items: [
            { label: 'One-Time', src: '/client/components/cardFields/oneTimePayment/html/src/recommended/index.html' },
            { label: 'Save Card', src: '/client/components/cardFields/savePayment/html/src/index.html' },
            { label: '3D Secure', src: '/client/components/cardFields/oneTimePayment/html/src/advanced/threeDSecure/index.html' },
        ]},
        { category: 'Guest', items: [
            { label: 'Branded Card', src: '/client/components/paypalGuestPayments/html/src/recommended/index.html' },
            { label: 'Shipping', src: '/client/components/paypalGuestPayments/html/src/shipping/index.html' },
            { label: 'Expand on Load', src: '/client/components/paypalGuestPayments/html/src/onload/index.html' },
        ]},
        { category: 'Subscriptions', items: [
            { label: 'Subscribe', src: '/client/components/paypalSubscriptions/html/src/recommended/index.html' },
        ]},
        { category: 'Messages', items: [
            { label: 'Recommended', src: '/client/components/paypalMessages/html/src/recommended/index.html' },
            { label: 'Advanced', src: '/client/components/paypalMessages/html/src/advanced/index.html' },
        ]},
        { category: 'Venmo', items: [
            { label: 'One-Time', src: '/client/components/venmoPayments/oneTimePayment/html/src/index.html' },
        ]},
        { category: 'Fastlane', items: [
            { label: 'Checkout', src: '/client/components/fastlane/html/src/index.html' },
        ]},
        { category: 'Apple Pay', items: [
            { label: 'Payment', src: '/client/components/applepayPayments/html/src/index.html' },
        ]},
        { category: 'Google Pay', items: [
            { label: 'Payment', src: '/client/components/googlepayPayments/oneTimePayment/html/src/index.html' },
        ]},
        { category: 'Bank ACH', items: [
            { label: 'Payment', src: '/client/components/bankAchPayments/oneTimePayment/html/src/recommended/index.html' },
        ]},
        { category: 'EU Payments', items: [
            { label: 'Bancontact', src: '/client/components/bancontactPayments/html/src/index.html' },
            { label: 'Blik', src: '/client/components/blikPayments/html/src/index.html' },
            { label: 'P24', src: '/client/components/p24Payments/html/src/index.html' },
            { label: 'iDEAL', src: '/client/components/idealPayments/html/src/index.html' },
            { label: 'EPS', src: '/client/components/epsPayments/html/src/index.html' },
            { label: 'SEPA', src: '/client/components/sepaPayments/html/src/index.html' },
        ]},
    ];

    const currentPath = window.location.pathname;

    // Find active category and item
    let activeCat = -1, activeItem = -1;
    for (let i = 0; i < products.length; i++) {
        for (let j = 0; j < products[i].items.length; j++) {
            if (currentPath === products[i].items[j].src) {
                activeCat = i;
                activeItem = j;
                break;
            }
        }
        if (activeCat >= 0) break;
    }

    const nav = document.createElement('div');
    nav.id = 'sdk-nav';
    nav.innerHTML = '<style>' +
        '#sdk-nav{position:sticky;top:0;z-index:9999;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;}' +
        '#sdk-nav .nav-header{display:flex;align-items:center;gap:12px;padding:8px 24px;background:#111;border-bottom:1px solid #222;}' +
        '#sdk-nav .nav-logo{width:28px;height:28px;background:linear-gradient(135deg,#003087,#0070ba);border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:800;color:#fff;}' +
        '#sdk-nav .nav-title{font-size:13px;font-weight:600;color:#fff;}' +
        '#sdk-nav .nav-badge{background:#1a3a5c;color:#5b9bd5;padding:1px 6px;border-radius:3px;font-size:10px;font-weight:600;}' +
        '#sdk-nav .cat-bar{display:flex;background:#141414;border-bottom:1px solid #222;padding:0 24px;overflow-x:auto;gap:0;}' +
        '#sdk-nav .cat-tab{padding:8px 14px;font-size:11px;font-weight:600;color:#555;cursor:pointer;border-bottom:2px solid transparent;white-space:nowrap;text-decoration:none;transition:all 0.15s;}' +
        '#sdk-nav .cat-tab:hover{color:#aaa;}' +
        '#sdk-nav .cat-tab.active{color:#0070ba;border-bottom-color:#0070ba;}' +
        '#sdk-nav .sub-bar{display:flex;background:#0d0d0d;border-bottom:1px solid #1a1a1a;padding:0 24px;overflow-x:auto;gap:0;}' +
        '#sdk-nav .sub-tab{padding:6px 12px;font-size:10px;color:#444;cursor:pointer;border-bottom:2px solid transparent;white-space:nowrap;text-decoration:none;transition:all 0.15s;}' +
        '#sdk-nav .sub-tab:hover{color:#888;}' +
        '#sdk-nav .sub-tab.active{color:#5b9bd5;border-bottom-color:#5b9bd5;}' +
    '</style>' +
    '<div class="nav-header">' +
        '<div class="nav-logo">P</div>' +
        '<span class="nav-title">PayPal Web SDK v6</span>' +
        '<span class="nav-badge">ALL PRODUCTS</span>' +
    '</div>' +
    '<div class="cat-bar">' +
        products.map(function(p, i) {
            var firstSrc = p.items[0].src;
            return '<a class="cat-tab' + (i === activeCat ? ' active' : '') + '" href="' + firstSrc + '">' + p.category + '</a>';
        }).join('') +
    '</div>' +
    (activeCat >= 0 && products[activeCat].items.length > 1 ?
        '<div class="sub-bar">' +
            products[activeCat].items.map(function(item, j) {
                return '<a class="sub-tab' + (j === activeItem ? ' active' : '') + '" href="' + item.src + '">' + item.label + '</a>';
            }).join('') +
        '</div>'
    : '');

    document.body.insertBefore(nav, document.body.firstChild);
})();
