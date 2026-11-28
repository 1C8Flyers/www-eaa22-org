---
title: "Contact"
layout: "chapter-form"
showVisitInfo: true
formOverview: |
  Connect with EAA Chapter 22 to attend meetings, volunteer, or ask about programs.
---

<form class="cf-signup chapter-form" method="POST" action="https://chapterforge.eaa22.org/public/forms/contact-us" onsubmit="if (!this.elements.SubmissionKey.value) this.elements.SubmissionKey.value = crypto.randomUUID();">
	<input type="hidden" name="SubmissionKey" value="" />
	<div class="cf-grid">
		<div class="cf-field"><label for="contact-first-name">First Name</label><input id="contact-first-name" name="FirstName" autocomplete="given-name" required /></div>
		<div class="cf-field"><label for="contact-last-name">Last Name</label><input id="contact-last-name" name="LastName" autocomplete="family-name" required /></div>
		<div class="cf-field"><label for="contact-email">Email</label><input id="contact-email" name="Email" type="email" autocomplete="email" required /></div>
		<div class="cf-field"><label for="contact-eaa-number">EAA Number (optional)</label><input id="contact-eaa-number" name="EAANumber" /></div>
		<div class="cf-field cf-full">
			<label for="contact-message">Message</label>
			<textarea id="contact-message" name="Message"></textarea>
		</div>
		<div class="cf-field cf-full"><label for="contact-street">Street Address</label><input id="contact-street" name="Street" autocomplete="street-address" required /></div>
		<div class="cf-field"><label for="contact-city">City</label><input id="contact-city" name="City" autocomplete="address-level2" required /></div>
		<div class="cf-field"><label for="contact-state">State</label><input id="contact-state" name="State" autocomplete="address-level1" required /></div>
		<div class="cf-field"><label for="contact-zip">ZIP</label><input id="contact-zip" name="Zip" autocomplete="postal-code" required /></div>
		<div class="cf-field cf-full">
			<label for="contact-hear-about">How did you hear about us?</label>
			<select id="contact-hear-about" name="HearAbout">
				<option value="">Select...</option>
				<option>Friend or family</option>
				<option>Chapter event</option>
				<option>EAA website</option>
				<option>Social media</option>
				<option>Search engine</option>
				<option>Other</option>
			</select>
		</div>
	</div>
	<div class="cf-session">Session: Contact Us</div>
	<div class="cf-notice">By submitting this form, you agree to be added to our chapter events email list.</div>
	<input type="text" name="website" style="display:none" tabindex="-1" autocomplete="off" />
	<div class="cf-actions"><button class="cf-submit" type="submit">Submit</button></div>
</form>
