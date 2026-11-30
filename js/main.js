/**
 * Rangin Printers - Main Interactive Script
 * EmailJS Lead Integration + Direct WhatsApp Messaging
 */

// ============================================================================
// EMAILJS CONFIGURATION
// To connect your free EmailJS account (https://www.emailjs.com):
// 1. Go to Email Services -> Add New Service (e.g., Gmail) -> Copy Service ID
// 2. Go to Email Templates -> Create New Template -> Copy Template ID
// 3. Go to Account Settings -> API Keys -> Copy Public Key
// Paste the 3 keys below:
// ============================================================================
const EMAILJS_CONFIG = {
  publicKey: "YOUR_PUBLIC_KEY",      // e.g. "XyZ123abc456"
  serviceId: "YOUR_SERVICE_ID",      // e.g. "service_ragin"
  templateId: "YOUR_TEMPLATE_ID"     // e.g. "template_leads"
};

document.addEventListener('DOMContentLoaded', function () {
  // Initialize EmailJS if available and public key is configured
  if (typeof emailjs !== 'undefined' && EMAILJS_CONFIG.publicKey && EMAILJS_CONFIG.publicKey !== 'YOUR_PUBLIC_KEY') {
    emailjs.init({
      publicKey: EMAILJS_CONFIG.publicKey
    });
  }

  // 1. Mobile Navigation Menu Toggle
  var mobileMenuBtn = document.getElementById('mobileMenuBtn');
  var mobileDrawer = document.getElementById('mobileDrawer');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', function () {
      var isOpen = mobileDrawer.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      mobileMenuBtn.textContent = isOpen ? '✕' : '☰';
    });

    var mobileLinks = mobileDrawer.querySelectorAll('a');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        mobileDrawer.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.textContent = '☰';
      });
    });
  }

  // 2. Quote Form Submission (EmailJS + Instant WhatsApp Fallback)
  var quoteForm = document.getElementById('quoteForm');
  var formAlert = document.getElementById('formAlert');
  var submitBtn = document.getElementById('submitBtn');
  var whatsappQuoteBtn = document.getElementById('whatsappQuoteBtn');

  function showAlert(message, type) {
    if (!formAlert) return;
    formAlert.className = 'form-alert ' + type;
    formAlert.innerHTML = message;
    formAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function getFormValues() {
    return {
      name: (document.getElementById('clientName') || {}).value || '',
      phone: (document.getElementById('clientPhone') || {}).value || '',
      email: (document.getElementById('clientEmail') || {}).value || '',
      product: (document.getElementById('productCategory') || {}).value || '',
      quantity: (document.getElementById('quantity') || {}).value || '',
      timeline: (document.getElementById('timeline') || {}).value || '',
      notes: (document.getElementById('projectDetails') || {}).value || 'Standard specification'
    };
  }

  function openWhatsAppLead(data) {
    var message =
      "👋 *New Print Lead - Rangin Printers*\n\n" +
      "👤 *Name:* " + (data.name ? data.name.trim() : 'Customer') + "\n" +
      "📱 *Phone:* " + (data.phone ? data.phone.trim() : 'Not provided') + "\n" +
      "✉️ *Email:* " + (data.email ? data.email.trim() : 'Not provided') + "\n" +
      "🏷️ *Product:* " + data.product + "\n" +
      "📦 *Quantity:* " + data.quantity + "\n" +
      "⏱️ *Urgency:* " + data.timeline + "\n" +
      "📝 *Notes:* " + (data.notes ? data.notes.trim() : 'Standard') + "\n\n" +
      "Please confirm quotation & proofing timeline.";

    var whatsappUrl = "https://wa.me/919876543210?text=" + encodeURIComponent(message);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  }

  if (quoteForm) {
    quoteForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var data = getFormValues();

      if (!data.name || !data.phone || !data.email) {
        showAlert('⚠️ Please fill in all required fields (Name, Phone, and Email).', 'error');
        return;
      }

      var isConfigured = typeof emailjs !== 'undefined' &&
                         EMAILJS_CONFIG.publicKey !== 'YOUR_PUBLIC_KEY' &&
                         EMAILJS_CONFIG.serviceId !== 'YOUR_SERVICE_ID' &&
                         EMAILJS_CONFIG.templateId !== 'YOUR_TEMPLATE_ID';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending Inquiry...';
      }

      if (isConfigured) {
        // Send email via EmailJS
        emailjs.sendForm(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, quoteForm)
          .then(function () {
            showAlert('✓ <strong>Thank you!</strong> Your inquiry has been emailed to our production desk. Our team will contact you shortly.', 'success');
            quoteForm.reset();
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = '✓ Inquiry Sent Successfully';
              setTimeout(function () {
                submitBtn.innerHTML = 'Submit Inquiry via Email';
              }, 4000);
            }
          })
          .catch(function (error) {
            console.error('EmailJS Delivery Error:', error);
            showAlert('⚠️ Email service encountered a network issue. Opening WhatsApp so your inquiry is sent instantly...', 'info');
            openWhatsAppLead(data);
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = 'Submit Inquiry via Email';
            }
          });
      } else {
        // Fallback / Initial setup mode: prompt user to add EmailJS credentials and route lead to WhatsApp!
        setTimeout(function () {
          showAlert(
            '✓ <strong>Inquiry captured!</strong> To receive automated emails directly in your inbox, enter your free <a href="https://www.emailjs.com" target="_blank" style="text-decoration: underline; font-weight: 700;">EmailJS.com</a> credentials in <code>js/main.js</code>.<br><br>👉 Opening direct WhatsApp proof desk with your formatted lead now...',
            'info'
          );
          openWhatsAppLead(data);

          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Submit Inquiry via Email';
          }
        }, 500);
      }
    });

    // Secondary WhatsApp direct button
    if (whatsappQuoteBtn) {
      whatsappQuoteBtn.addEventListener('click', function () {
        var data = getFormValues();
        openWhatsAppLead(data);
      });
    }
  }

  // 3. Smooth scrolling for internal anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        var targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth'
          });
        }
      }
    });
  });
});
