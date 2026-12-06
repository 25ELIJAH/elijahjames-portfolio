<script setup lang="ts">
import { contact, settings, contactServices } from "~/data/site";

const form = reactive({ name: "", service: "", location: "", message: "" });
const status = ref<"idle" | "sending" | "sent" | "error">("idle");
const sentName = ref("");

async function submit() {
  // No form service set up: open the visitor's email app with the details filled in.
  if (!settings.formEndpoint) {
    const body = `Full name: ${form.name}\nService wanted: ${form.service}\nLocation: ${form.location}\n\n${form.message}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      "New enquiry from your portfolio"
    )}&body=${encodeURIComponent(body)}`;
    return;
  }
  status.value = "sending";
  try {
    const res = await fetch(settings.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...(settings.formAccessKey ? { access_key: settings.formAccessKey } : {}),
        subject: `New enquiry: ${form.service}`,
        from_name: "Portfolio website",
        "Full name": form.name,
        "Service wanted": form.service,
        Location: form.location,
        Message: form.message,
        botcheck: "", // spam trap, stays empty for real visitors
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success === false) throw new Error("Request failed");
    sentName.value = form.name.split(" ")[0];
    status.value = "sent";
    form.name = form.service = form.location = form.message = "";
  } catch {
    status.value = "error";
  }
}

// Simple line icons, 24x24
const icons = {
  mail: "M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zM3 7l9 6 9-6",
  phone: "M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z",
  chat: "M21 11.5a8.4 8.4 0 01-12.4 7.4L3 21l2.1-5.4A8.5 8.5 0 1121 11.5z",
  calendar: "M3 5h18v16H3zM3 10h18M8 3v4M16 3v4",
};

function sendAnother() {
  status.value = "idle";
}
</script>

<template>
  <section id="contact" class="wrap section">
    <RevealBlock class="section-head">
      <p class="kicker">Contact</p>
      <h2>Let's work together</h2>
      <p class="about-text">Tell me what you need and I'll get back to you. You can also reach me directly.</p>
    </RevealBlock>

    <RevealBlock>
      <div class="contact-card">
        <div class="contact-info">
          <h3>Get in touch</h3>
          <ul class="contact-rows">
            <li>
              <span class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path :d="icons.mail" /></svg></span>
              <div><small>Email</small><a :href="`mailto:${contact.email}`">{{ contact.email }}</a></div>
            </li>
            <li>
              <span class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path :d="icons.phone" /></svg></span>
              <div><small>Phone</small><a :href="`tel:${contact.phoneHref}`">{{ contact.phone }}</a></div>
            </li>
            <li v-if="settings.whatsapp">
              <span class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path :d="icons.chat" /></svg></span>
              <div><small>WhatsApp</small><a :href="`https://wa.me/${settings.whatsapp}`" target="_blank" rel="noopener noreferrer">Message me on WhatsApp</a></div>
            </li>
            <li v-if="settings.bookingUrl">
              <span class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path :d="icons.calendar" /></svg></span>
              <div><small>Book a call</small><a :href="settings.bookingUrl" target="_blank" rel="noopener noreferrer">Schedule a call</a></div>
            </li>
          </ul>
          <div class="contact-social">
            <small>Find me on</small>
            <SocialLinks />
          </div>
        </div>

        <div class="contact-form">
          <div v-if="status === 'sent'" class="form-done" role="status" aria-live="polite">
            <span class="done-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
            </span>
            <h3>Message received</h3>
            <p>
              Thank you<span v-if="sentName">, {{ sentName }}</span>. Your details and message have been received and
              sent to me. I'll get back to you soon.
            </p>
            <button class="btn btn-outline" type="button" @click="sendAnother">Send another message</button>
          </div>

          <form v-else class="form" @submit.prevent="submit">
            <h3>Send a message</h3>
            <div class="form-row">
              <label>
                <span>Full name</span>
                <input v-model.trim="form.name" type="text" name="full_name" required autocomplete="name" placeholder="Your full name" />
              </label>
              <label>
                <span>Location</span>
                <input v-model.trim="form.location" type="text" name="location" required autocomplete="address-level2" placeholder="City or town, country" />
              </label>
            </div>
            <label>
              <span>Service wanted</span>
              <select v-model="form.service" name="service" required>
                <option value="" disabled>Choose a service</option>
                <option v-for="s in contactServices" :key="s" :value="s">{{ s }}</option>
              </select>
            </label>
            <label>
              <span>Message</span>
              <textarea v-model.trim="form.message" name="message" rows="5" required placeholder="Tell me about your project or what you need"></textarea>
            </label>
            <button class="btn" type="submit" :disabled="status === 'sending'">
              {{ status === "sending" ? "Sending…" : "Send message" }}
            </button>
            <p class="form-privacy">Your details go only to me and are used only to reply to you.</p>
            <p v-if="status === 'error'" class="form-note bad" role="alert">
              Something went wrong and your message was not sent. Please try again, or email me at {{ contact.email }}.
            </p>
          </form>
        </div>
      </div>
    </RevealBlock>
  </section>
</template>
