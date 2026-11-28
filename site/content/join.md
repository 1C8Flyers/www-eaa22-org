---
title: "Join"
layout: "chapter-form"
formPhoto: "/images/chapter-group.webp"
formPhotoAlt: "Chapter members posing with model aircraft inside a hangar"
formLead: "Join EAA Chapter 22 and become part of a welcoming aviation community at Cottonwood Airport."
formPrompt: "Complete the form below to get started."
formOverview: |
  Whether you're a pilot, student, builder, or simply aviation-curious, chapter membership connects you with:

  - Monthly chapter events and hands-on activities
  - Youth and education programs
  - Mentorship from experienced aviators and builders
  - Volunteer opportunities that strengthen local aviation

---

<form class="cf-signup chapter-form" method="POST" action="https://chapterforge.eaa22.org/public/member-signup">
  <div class="cf-grid">
    <div class="cf-field cf-full">
      <label for="join-member-type">Membership Type</label>
      <select id="join-member-type" name="MemberType" required>
        <option value="Individual" selected>Individual - $25</option>
        <option value="Family">Family - $40</option>
        <option value="Student">Student</option>
      </select>
    </div>
    <div class="cf-field"><label for="join-first-name">First Name</label><input id="join-first-name" name="FirstName" autocomplete="given-name" required /></div>
    <div class="cf-field"><label for="join-last-name">Last Name</label><input id="join-last-name" name="LastName" autocomplete="family-name" required /></div>
    <div class="cf-field"><label for="join-email">Email</label><input id="join-email" name="Email" type="email" autocomplete="email" required /></div>
    <div class="cf-field"><label for="join-eaa-number">EAA Number (optional)</label><input id="join-eaa-number" name="EAANumber" /></div>
    <div class="cf-field cf-full"><label for="join-street">Street Address</label><input id="join-street" name="Street" autocomplete="street-address" required /></div>
    <div class="cf-field"><label for="join-city">City</label><input id="join-city" name="City" autocomplete="address-level2" required /></div>
    <div class="cf-field"><label for="join-state">State</label><input id="join-state" name="State" autocomplete="address-level1" required /></div>
    <div class="cf-field"><label for="join-zip">ZIP</label><input id="join-zip" name="Zip" autocomplete="postal-code" required /></div>
    <div class="cf-field cf-full">
      <label for="join-hear-about">How did you hear about us?</label>
      <select id="join-hear-about" name="HearAbout">
        <option value="">Select...</option>
        <option>Friend or family</option>
        <option>Chapter event</option>
        <option>EAA website</option>
        <option>Social media</option>
        <option>Search engine</option>
        <option>Other</option>
      </select>
    </div>
    <div class="cf-field cf-full">
      <label class="cf-checkbox"><input type="checkbox" name="PayOnline" value="true" checked />Pay online after submitting</label>
    </div>
  </div>
  <div class="cf-notice">By submitting this form, you agree to be added to our chapter events email list.</div>
  <input type="text" name="website" style="display:none" tabindex="-1" autocomplete="off" />
  <div class="cf-actions"><button class="cf-submit" type="submit">Submit</button></div>
</form>
