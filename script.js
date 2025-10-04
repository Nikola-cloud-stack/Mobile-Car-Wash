const SERVICE_KEYS = ['exterior', 'interior', 'detailing', 'wax'];

const translations = {
  mk: {
    nav: ["Услуги", "Клиенти", "Контакт", "За нас"],
    heroText: "Луксузно мобилно миење – каде и да сте!",
    bookNow: "Закажи миење",
    bookNowHero: "Закажи сега",
    services: "Наши услуги",
    serviceList: [
      { title: "Екстериерно миење", price: "Од 500 ден." },
      { title: "Интериерно чистење", price: "Од 700 ден." },
      { title: "Детализирање", price: "Од 1500 ден." },
      { title: "Восок / Полирање", price: "Од 1000 ден." }
    ],
    serviceOptions: [
      "Екстериерно миење",
      "Интериерно чистење",
      "Детализирање",
      "Восок / Полирање"
    ],
    testimonials: "Што велат клиентите",
    testimonial1: "“Возилото ми блеска како ново – вистински луксуз!”",
    testimonial2: "“Професионално, брзо и со стил. Препорачувам!”",
    testimonial3: "“Најдоброто искуство со мобилно перење автомобили што некогаш сум го имала.”",
    contact: "Контакт",
    name: "Име и Презиме",
    phone: "Телефон",
    car: "Модел на возило",
    location: "Локација",
    chooseService: "Избери услуга",
    aboutTitle: "За нас",
    aboutText: "WashGo е луксузно мобилно миење кое доаѓа кај вас, каде и да сте. Нудиме екстериерно, интериерно, детално чистење и восок/полирање.",
    footer: "Луксузно мобилно миење",
    socialText: "Следете не на социјалните мрежи за новости и промоции.",
    bookingTitle: "Закажи миење",
    bookingButton: "Закажи",
  },
  en: {
    nav: ["Services", "Clients", "Contact", "About Us"],
    heroText: "Luxury mobile car wash – wherever you are!",
    bookNow: "Book Wash",
    bookNowHero: "Book Now",
    services: "Our Services",
    serviceList: [
      { title: "Exterior Wash", price: "From 500 MKD" },
      { title: "Interior Cleaning", price: "From 700 MKD" },
      { title: "Detailing", price: "From 1500 MKD" },
      { title: "Wax / Polishing", price: "From 1000 MKD" }
    ],
    serviceOptions: [
      "Exterior Wash",
      "Interior Cleaning",
      "Detailing",
      "Wax / Polishing"
    ],
    testimonials: "What Clients Say",
    testimonial1: "“My car shines like new – true luxury!”",
    testimonial2: "“Professional, fast and stylish. Highly recommended!”",
    testimonial3: "“Best mobile car wash experience I've ever had.”",
    contact: "Contact",
    name: "Full Name",
    phone: "Phone",
    car: "Car Model",
    location: "Location",
    chooseService: "Choose a service",
    aboutTitle: "About Us",
    aboutText: "WashGo is a luxury mobile car wash that comes to you wherever you are. We offer exterior, interior, detailing and wax/polishing services.",
    footer: "Luxury Mobile Car Wash",
    socialText: "Follow us on social media for updates and promotions.",
    bookingTitle: "Book a Wash",
    bookingButton: "Book",
  }
};


document.querySelectorAll(".open-booking").forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault();
    document.getElementById("bookingModel").style.display = "flex";
  });
});

document.querySelector(".close").addEventListener("click", () => {
  document.getElementById("bookingModel").style.display = "none";
});

window.addEventListener("click", e => {
  if(e.target === document.getElementById("bookingModel")){
    document.getElementById("bookingModel").style.display = "none";
  }
});


function normalizeLang(input) {
  if(!input) return 'mk';
  input = input.toString().toLowerCase().trim();
  if(input === 'mk' || input === 'mkd' || input === 'мак') return 'mk';
  if(input === 'en' || input === 'eng' || input === 'english') return 'en';
  return 'mk';
}


function setLanguage(lang){
  lang = normalizeLang(lang);
  document.documentElement.lang = lang;
  const t = translations[lang];

  
  document.querySelectorAll(".navbar a").forEach((link, i) => {
    if(t.nav[i]) link.textContent = t.nav[i];
  });

  
  const hero = document.querySelector(".hero h2");
  if(hero) hero.textContent = t.heroText;
  document.querySelectorAll(".open-booking").forEach(btn => {
    btn.textContent = (btn.closest(".hero")) ? t.bookNowHero : t.bookNow;
  });

  document.querySelector(".services h2").textContent = t.services;
  document.querySelectorAll(".service").forEach((card, i) => {
    if(t.serviceList[i]){
      card.querySelector("h3").textContent = t.serviceList[i].title;
      card.querySelector("p").textContent = t.serviceList[i].price;
    }
  });

  
  document.querySelector(".testimonials h2").textContent = t.testimonials;
  const tboxes = document.querySelectorAll(".testimonial");
  if(tboxes[0]) tboxes[0].querySelector("p").textContent = t.testimonial1;
  if(tboxes[1]) tboxes[1].querySelector("p").textContent = t.testimonial2;
  if(tboxes[2]) tboxes[2].querySelector("p").textContent = t.testimonial3;

  
  document.querySelector(".contact h2").textContent = t.contact;
  document.querySelector("input[name='name']").placeholder = t.name;
  document.querySelector("input[name='phone']").placeholder = t.phone;
  document.querySelector("input[name='car']").placeholder = t.car;
  document.querySelector("input[name='location']").placeholder = t.location;


  const serviceSelect = document.querySelector("select[name='service']");
  if(serviceSelect){
    if(serviceSelect.options[0]){
      serviceSelect.options[0].textContent = t.chooseService;
      serviceSelect.options[0].value = "";
    }

    
    SERVICE_KEYS.forEach((key, i) => {
      let opt;
      if(serviceSelect.options[i+1]) {
        opt = serviceSelect.options[i+1];
      } else {
        opt = document.createElement('option');
        serviceSelect.appendChild(opt);
      }
      opt.value = key;
      opt.textContent = t.serviceOptions[i] || key;
    });
  }

  
  const aboutSection = document.querySelector(".about");
  if(aboutSection){
    aboutSection.querySelector("h2").textContent = t.aboutTitle;
    aboutSection.querySelector("p").textContent = t.aboutText;
  }

  document.querySelector("footer").textContent = `© 2025 WashGo | ${t.footer}`;

  const contactSection = document.querySelector(".contact");
  if(contactSection && contactSection.querySelectorAll("p")[2]){
    contactSection.querySelectorAll("p")[2].textContent = t.socialText;
  }

  const modalH2 = document.querySelector(".model-content h2");
  if(modalH2) modalH2.textContent = t.bookingTitle;
  const bookBtn = document.querySelector("#bookingForm button");
  if(bookBtn) bookBtn.textContent = t.bookingButton;
}


document.querySelectorAll(".lang-switch a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const datasetLang = link.dataset && link.dataset.lang;
    const langFromText = link.textContent.toLowerCase();
    const pick = datasetLang || langFromText;
    setLanguage(pick);
  });
});


document.getElementById('bookingForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = this.name.value || '';
  const serviceKey = this.service.value;
  const lang = normalizeLang(document.documentElement.lang || "mk");
  const t = translations[lang];

  
  let serviceTitle = '';
  if(serviceKey){
    const idx = SERVICE_KEYS.indexOf(serviceKey);
    if(idx !== -1 && t.serviceOptions[idx]) serviceTitle = t.serviceOptions[idx];
    else serviceTitle = serviceKey;
  } else {
    serviceTitle = (lang === 'mk') ? 'услуга' : 'service';
  }

  
  if(lang === "mk"){
    document.getElementById('formMessage').textContent =
      `Благодариме, ${name}! Вашето „${serviceTitle}“ е успешно закажано.`;
  } else {
    document.getElementById('formMessage').textContent =
      `Thank you, ${name}! Your "${serviceTitle}" has been booked successfully.`;
  }

  document.getElementById('formMessage').style.color = "#d4af37";
  this.reset();
});


setLanguage("mk");
