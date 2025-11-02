(function(){
  function fillYears(){
    var years = document.querySelectorAll('[id^="year"]');
    var y = new Date().getFullYear();
    years.forEach(function(el){ el.textContent = y; });
  }
  fillYears();
  document.querySelectorAll('[id^="nav-toggle"]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var controls = btn.getAttribute('aria-controls');
      var nav = document.getElementById(controls);
      if(!nav) return;
      var is = nav.classList.toggle('show');
      btn.setAttribute('aria-expanded', is ? 'true' : 'false');
    });
  });
  var dictionary = {
    "nav.home": {fr:"Accueil", en:"Home"},
    "nav.about": {fr:"À propos", en:"About"},
    "nav.services": {fr:"Services", en:"Services"},
    "nav.contact": {fr:"Contact", en:"Contact"},
    "hero.title": {fr:"Le chemin de la performance humaine", en:"The path to human performance"},
    "hero.subtitle": {fr:"Chaque talent mérite un chemin clair, chaque entreprise mérite une vision humaine.", en:"Every talent deserves a clear path, every organization deserves a human-centered vision."},
    "hero.cta": {fr:"Découvrir nos services", en:"Discover our services"},
    "hero.cta2": {fr:"Nous contacter", en:"Contact us"},
    "values.title": {fr:"Nos engagements", en:"Our commitments"},
    "values.clarity.title": {fr:"Clarté", en:"Clarity"},
    "values.clarity.text": {fr:"Des processus transparents et des recommandations limpides pour prendre les bonnes décisions.", en:"Transparent processes and clear recommendations to make the right decisions."},
    "values.humanity.title": {fr:"Humanité", en:"Humanity"},
    "values.humanity.text": {fr:"Une approche respectueuse des personnes, centrée sur le développement et le bien-être.", en:"A respectful approach, focused on development and wellbeing."},
    "values.excellence.title": {fr:"Exigence", en:"Excellence"},
    "values.excellence.text": {fr:"Des standards professionnels élevés et des solutions adaptées aux réalités locales.", en:"High professional standards and solutions adapted to local realities."},
    "servicesPreview.title": {fr:"Ce que nous faisons", en:"What we do"},
    "servicesPreview.recruit.title": {fr:"Recrutement", en:"Recruitment"},
    "servicesPreview.recruit.text": {fr:"Sélection, évaluation et intégration des talents.", en:"Selection, assessment and onboarding of talents."},
    "servicesPreview.training.title": {fr:"Formation", en:"Training"},
    "servicesPreview.training.text": {fr:"Programmes sur mesure pour renforcer les compétences.", en:"Tailored programs to strengthen skills."},
    "servicesPreview.administration.title": {fr:"Gestion RH", en:"HR Management"},
    "servicesPreview.administration.text": {fr:"Support administratif et procédures RH efficaces.", en:"Administrative support and efficient HR procedures."},
    "servicesPreview.wellbeing.title": {fr:"Bien-être", en:"Wellbeing"},
    "servicesPreview.wellbeing.text": {fr:"Accompagnement psychologique et prévention des risques.", en:"Psychological support and risk prevention."},
    "servicesPreview.cta": {fr:"Voir tous les services", en:"See all services"},
    "stats.clients": {fr:"clients accompagnés", en:"clients supported"},
    "stats.participants": {fr:"participants formés", en:"participants trained"},
    "stats.satisfaction": {fr:"satisfaction (moyenne)", en:"average satisfaction"},
    "about.title": {fr:"Sira RH Consulting – Le chemin de la performance humaine", en:"Sira RH Consulting – The path to human performance"},
    "about.intro": {fr:"Sira RH Consulting est un cabinet de conseil en ressources humaines basé au Burkina Faso, né d’une conviction forte : la réussite durable des organisations passe par une gestion humaine, stratégique et alignée sur les valeurs.", en:"Sira RH Consulting is an HR consulting firm based in Burkina Faso, born from a strong conviction: sustainable success comes from human-centered, strategic and values-aligned management."},
    "about.missionTitle": {fr:"Notre mission", en:"Our mission"},
    "about.missionText": {fr:"Accompagner les entreprises et les talents sur une voie claire, structurée et porteuse de sens. Nous intervenons à chaque étape du cycle RH — recrutement, formation, gestion administrative, santé mentale au travail — avec rigueur et bienveillance.", en:"To guide companies and talents on a clear, structured and meaningful path. We work across the HR lifecycle — recruitment, training, administration, workplace mental health — with rigor and compassion."},
    "about.valuesTitle": {fr:"Nos valeurs", en:"Our values"},
    "about.values.humanity": {fr:"Humanité", en:"Humanity"},
    "about.values.culture": {fr:"Proximité culturelle", en:"Cultural proximity"},
    "about.values.excellence": {fr:"Exigence professionnelle", en:"Professional excellence"},
    "about.values.vision": {fr:"Vision stratégique", en:"Strategic vision"},
    "about.teamTitle": {fr:"Notre équipe", en:"Our team"},
    "about.teamText": {fr:"Une équipe pluridisciplinaire alliant expertise RH, psychologie du travail et expérience terrain.", en:"A multidisciplinary team combining HR expertise, occupational psychology and field experience."},
    "services.title": {fr:"Nos services", en:"Our services"},
    "services.intro": {fr:"Nous concevons des solutions RH sur mesure, adaptées aux réalités locales et aux standards internationaux.", en:"We design tailored HR solutions adapted to local realities and international standards."},
    "services.recruit.title": {fr:"Recrutement & chasse de talents", en:"Recruitment & headhunting"},
    "services.recruit.text": {fr:"Définition de profil, sourcing, entretiens structurés et onboarding.", en:"Profile definition, sourcing, structured interviews and onboarding."},
    "services.training.title": {fr:"Formation & développement", en:"Training & development"},
    "services.training.text": {fr:"Formations adaptées (soft skills, management, techniques) avec évaluation post-formation.", en:"Tailored training (soft skills, management, technical) with post-training evaluation."},
    "services.hr.title": {fr:"Gestion administrative & conformité", en:"Administrative management & compliance"},
    "services.hr.text": {fr:"Mise en place de procédures RH, paie simplifiée, gestion des contrats.", en:"Implementation of HR procedures, payroll simplification, contract management."},
    "services.wellbeing.title": {fr:"Bien-être & santé mentale", en:"Wellbeing & mental health"},
    "services.wellbeing.text": {fr:"Accompagnement, ateliers de prévention et dispositifs d’écoute.", en:"Support, prevention workshops and listening services."},
    "services.strategy.title": {fr:"Conseil stratégique RH", en:"Strategic HR consulting"},
    "services.strategy.text": {fr:"Audit RH, plan de transformation et accompagnement au changement.", en:"HR audits, transformation plans and change management support."},
    "contact.title": {fr:"Contactez-nous", en:"Contact us"},
    "contact.intro": {fr:"Pour toute demande d’information, de devis ou de collaboration, remplissez le formulaire ci-dessous.", en:"For any information, quotation or collaboration request, please fill the form below."},
    "contact.form.name": {fr:"Nom complet", en:"Full name"},
    "contact.form.email": {fr:"Email", en:"Email"},
    "contact.form.phone": {fr:"Téléphone", en:"Phone"},
    "contact.form.message": {fr:"Message", en:"Message"},
    "contact.form.send": {fr:"Envoyer", en:"Send"},
    "contact.infoTitle": {fr:"Nos coordonnées", en:"Our contact details"},
    "footer.contact": {fr:"Contact", en:"Contact"},
    "footer.follow": {fr:"Suivez-nous", en:"Follow us"}
  };
  var currentLang = 'fr';
  function translatePage(lang){
    currentLang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var key = el.getAttribute('data-i18n');
      if(dictionary[key]){
        el.textContent = dictionary[key][lang] || dictionary[key]['fr'];
      }
    });
    document.querySelectorAll('.lang-switch').forEach(function(container){
      container.querySelectorAll('button').forEach(function(b){
        b.classList.remove('active');
      });
      var activeBtn = container.querySelector(lang === 'fr' ? '#lang-fr' : '#lang-en') ||
                      container.querySelector(lang === 'fr' ? '#lang-fr-2' : '#lang-en-2') ||
                      container.querySelector(lang === 'fr' ? '#lang-fr-3' : '#lang-en-3') ||
                      container.querySelector(lang === 'fr' ? '#lang-fr-4' : '#lang-en-4');
      if(activeBtn) activeBtn.classList.add('active');
    });
  }
  document.addEventListener('click', function(e){
    if(e.target && e.target.id && e.target.id.startsWith('lang-')){
      var parts = e.target.id.split('-');
      var lang = parts[1];
      translatePage(lang);
    }
  });
  translatePage('fr');
  var form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', function(ev){
      ev.preventDefault();
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var message = form.message.value.trim();
      var feedback = document.getElementById('form-feedback');
      if(!name || !email || !message){
        feedback.textContent = (currentLang === 'fr') ? "Veuillez remplir les champs obligatoires." : "Please complete the required fields.";
        feedback.style.color = '#c65a00';
        return;
      }
      feedback.textContent = (currentLang === 'fr') ? "Merci ! Votre message a été envoyé. Nous vous répondrons bientôt." : "Thank you! Your message has been sent. We'll reply soon.";
      feedback.style.color = '#0b5';
      form.reset();
    });
  }
})();
