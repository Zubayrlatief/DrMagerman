<template>
  <section
    v-if="visible"
    :id="consults.anchor"
    class="phone-consults"
    aria-labelledby="phone-consults-heading"
  >
    <div class="phone-consults__head">
      <div class="phone-consults__icon" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.24 1.02L6.62 10.79z" fill="currentColor"/>
        </svg>
      </div>
      <div>
        <p class="phone-consults__tag">Holiday period: 19 December &ndash; 5 January</p>
        <h2 id="phone-consults-heading">Telephone consultations over the holidays</h2>
        <p class="phone-consults__lead">
          Dr Magerman is consulting by telephone during the holiday break, strictly by appointment.
        </p>
      </div>
    </div>

    <ol class="phone-consults__steps">
      <li>
        <span class="phone-consults__num" aria-hidden="true">1</span>
        <h3>Book by email or Facebook</h3>
        <p v-if="showFormButton">
          Email <a :href="mailtoHref" @click="trackEmailClick">{{ consults.bookingEmail }}</a>,
          message us on <a :href="facebookUrl" target="_blank" rel="noopener noreferrer" @click="trackFacebookClick">Facebook</a>,
          or use the form on this page and choose &ldquo;Telephone Consultation&rdquo;.
        </p>
        <p v-else>
          Email <a :href="mailtoHref" @click="trackEmailClick">{{ consults.bookingEmail }}</a>
          or message us on <a :href="facebookUrl" target="_blank" rel="noopener noreferrer" @click="trackFacebookClick">Facebook</a>.
        </p>
      </li>
      <li>
        <span class="phone-consults__num" aria-hidden="true">2</span>
        <h3>Get your time</h3>
        <p>We&rsquo;ll reply with a time for your consultation and the practice&rsquo;s banking details.</p>
      </li>
      <li>
        <span class="phone-consults__num" aria-hidden="true">3</span>
        <h3>Send proof of payment</h3>
        <p>Send your proof of payment (POP) before the consultation. This secures your booking.</p>
      </li>
    </ol>

    <dl class="phone-consults__facts">
      <div>
        <dt>Fee</dt>
        <dd><strong>{{ consults.fee }}</strong>, as this is an extra service, or charged to your medical aid once available benefits are confirmed.</dd>
      </div>
      <div>
        <dt>Prescriptions</dt>
        <dd>Emailed to your nearest <span class="nowrap">Dis-Chem</span>. The programme only allows scripts to be sent to <span class="nowrap">Dis-Chem</span>.</dd>
      </div>
      <div>
        <dt>Medical certificates</dt>
        <dd>Emailed directly to you.</dd>
      </div>
    </dl>

    <div class="phone-consults__actions">
      <a :href="mailtoHref" class="btn btn-primary" @click="trackEmailClick">Email to book</a>
      <a
        :href="facebookUrl"
        class="btn btn-secondary"
        target="_blank"
        rel="noopener noreferrer"
        @click="trackFacebookClick"
      >Message us on Facebook</a>
      <button
        v-if="showFormButton"
        type="button"
        class="btn btn-secondary"
        @click="$emit('use-form')"
      >
        Book with the form
      </button>
    </div>

    <p class="phone-consults__note">
      Not for emergencies: call <a href="tel:10177">10177</a> or <a href="tel:112">112</a>.
      The practice reopens at {{ consults.reopens }}.
    </p>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { HOLIDAY_PHONE_CONSULTS, shouldShowHolidayPhoneConsults } from '../practice/hoursNotice'
import { trackEvent } from '../analytics'
import { FACEBOOK_URL } from '../seo/siteConfig'

defineProps({
  showFormButton: { type: Boolean, default: false }
})
defineEmits(['use-form'])

const consults = HOLIDAY_PHONE_CONSULTS
const facebookUrl = FACEBOOK_URL
const visible = computed(() => shouldShowHolidayPhoneConsults())

const mailtoHref = computed(() => {
  const subject = encodeURIComponent('Telephone consultation booking')
  const body = encodeURIComponent(
    'Full name:\nPhone number:\nMedical aid and number (if you have one):\n'
  )
  return `mailto:${consults.bookingEmail}?subject=${subject}&body=${body}`
})

function trackEmailClick() {
  trackEvent('phone_consult_email_click')
}

function trackFacebookClick() {
  trackEvent('phone_consult_facebook_click')
}
</script>

<style scoped>
.phone-consults {
  position: relative;
  margin-bottom: 1.75rem;
  padding: 1.75rem 1.75rem 1.5rem;
  background: var(--cb-paper);
  border: var(--neo-border);
  box-shadow: var(--neo-shadow);
  scroll-margin-top: 9rem;
}

.phone-consults__head {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  margin-bottom: 1.5rem;
}

.phone-consults__icon {
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--cb-accent);
  color: #fff;
  border: var(--neo-border);
  box-shadow: var(--neo-shadow-sm);
}

.phone-consults__tag {
  margin: 0 0 0.35rem;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--cb-accent-deep);
}

.phone-consults h2 {
  font-size: clamp(1.35rem, 2.6vw, 1.7rem);
  margin: 0 0 0.4rem;
  color: var(--neo-ink);
}

.phone-consults__lead {
  margin: 0;
  color: var(--text-secondary);
  line-height: 1.6;
  max-width: 44rem;
}

.phone-consults__steps {
  list-style: none;
  margin: 0 0 1.25rem;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.phone-consults__steps li {
  padding: 1rem 1.1rem 1.1rem;
  background: var(--neo-cream);
  border: var(--neo-border-thin);
  min-width: 0;
}

.phone-consults__num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.9rem;
  height: 1.9rem;
  margin-bottom: 0.65rem;
  font-weight: 800;
  font-size: 0.95rem;
  background: var(--cb-paper);
  border: var(--neo-border);
  box-shadow: 2px 2px 0 0 var(--neo-ink);
}

.phone-consults__steps h3 {
  font-size: 1rem;
  margin: 0 0 0.35rem;
}

.phone-consults__steps p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.55;
  overflow-wrap: break-word;
}

.phone-consults a:not(.btn) {
  color: var(--cb-accent);
  font-weight: 600;
}

.phone-consults a:not(.btn):hover {
  text-decoration: underline;
}

.phone-consults__facts {
  margin: 0 0 1.4rem;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border: var(--neo-border-thin);
}

.phone-consults__facts > div {
  padding: 0.9rem 1.1rem;
  min-width: 0;
}

.phone-consults__facts > div + div {
  border-left: var(--neo-border-thin);
}

.phone-consults__facts dt {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
  margin-bottom: 0.3rem;
}

.phone-consults__facts dd {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--neo-ink);
}

.nowrap {
  white-space: nowrap;
}

.phone-consults__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.phone-consults__note {
  margin: 0;
  padding-top: 0.85rem;
  border-top: 1px solid var(--slate-200, #e2e8f0);
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

@media (max-width: 860px) {
  .phone-consults__steps,
  .phone-consults__facts {
    grid-template-columns: 1fr;
  }

  .phone-consults__facts > div + div {
    border-left: none;
    border-top: var(--neo-border-thin);
  }
}

@media (max-width: 640px) {
  .phone-consults {
    padding: 1.35rem 1.15rem 1.25rem;
  }

  .phone-consults__head {
    flex-direction: column;
    gap: 0.75rem;
  }

  .phone-consults__icon {
    width: 44px;
    height: 44px;
  }

  .phone-consults__actions .btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
