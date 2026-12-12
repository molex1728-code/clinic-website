import en from "./en";
import am from "./am";

export const LANGUAGES = [
  { code: "en", label: "EN" },
  { code: "am", label: "አማርኛ" },
];

export const CLINIC = {
  name: "Amba Dialysis Speciality Clinic",
  shortName: "Amba Dialysis",
  phoneDisplay: "0911 244 505",
  phone: "+251911244505",
  tel: "tel:+251911244505",
  whatsappNumber: "251911244505",
  email: "ambadialysisclinic@gmail.com",
  address: "Addis Ababa, Ethiopia",
  maps: "https://maps.app.goo.gl/Ky26Nf1N6XuDYaAk9",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.533733849694!2d38.79240247414746!3d9.014978591045633!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85575c84ae2b%3A0x5d5e868011428410!2sAmba%20Dialysis%20Speciality%20Clinic!5e0!3m2!1sen!2set!4v1795366187770!5m2!1sen!2set",
  lat: 9.0149786,
  lng: 38.7949774,
  founder: "Dr. Ambachew Adebabay",
  founded: "2024-07",
};

export const whatsappUrl = (message) =>
  `https://wa.me/${CLINIC.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const WHATSAPP_URL = whatsappUrl(
  "Hello Amba Dialysis Speciality Clinic, I would like to book an appointment."
);

const UPLOADS = "https://media.base44.com/images/public/6b027d8341ce744b12833f98";

export const LOGO = `${UPLOADS}/812508291_logo.jpg`;

// The registered company the clinic operates under.
export const PARENT_COMPANY = {
  nameEn: "AMNTE DDI BUSINESS PLC",
  nameAm: "አማንተ ዲዲአይ ቢዝነስ ኃላ የተ የግ ማህበር",
};

// The clinic's own photographs. Laboratory, ultrasound, X-ray and consultation
// images are still stand-ins and are marked where they are used.
export const IMAGES = {
  exterior: `${UPLOADS}/b1ba01340_exterior.jpg`,
  courtyard: `${UPLOADS}/46e535d81_courtyard-2.jpg`,
  coveredEntrance: `${UPLOADS}/541f9fa88_covered-entrance.jpg`,
  streetApproach: `${UPLOADS}/89087008c_street.jpg`,
  dialysisWide: `${UPLOADS}/bc56ebb7c_dialysis-ward.jpg`,
  dialysisLong: `${UPLOADS}/83fe16535_dialysis-long.jpg`,
  dialysisEntrance: `${UPLOADS}/e207c1521_dialysis-entrance.jpg`,
  treatmentCeiling: `${UPLOADS}/5fa93e970_treatment-room.jpg`,
  lab: "https://media.base44.com/images/public/6b027d8341ce744b12833f98/5713d7d32_generated_image.png",
  ultrasound:
    "https://media.base44.com/images/public/6b027d8341ce744b12833f98/2c3823be2_generated_image.png",
  xray: "https://media.base44.com/images/public/6b027d8341ce744b12833f98/a635742f5_generated_image.png",
  consultation:
    "https://media.base44.com/images/public/6b027d8341ce744b12833f98/73f41be30_generated_image.png",
};

export const GALLERY = [
  { src: IMAGES.dialysisWide, captionIndex: 0 },
  { src: IMAGES.dialysisLong, captionIndex: 1 },
  { src: IMAGES.dialysisEntrance, captionIndex: 2 },
  { src: IMAGES.treatmentCeiling, captionIndex: 3 },
  { src: IMAGES.coveredEntrance, captionIndex: 4 },
];

export const getContent = (lang) => (lang === "am" ? am : en);

export const SERVICE_IMAGE = {
  "renal-care-dialysis": IMAGES.dialysisWide,
  "internal-medicine": IMAGES.consultation,
  laboratory: IMAGES.lab,
  ultrasound: IMAGES.ultrasound,
  xray: IMAGES.xray,
};

export const FORM_SERVICES = [
  { value: "renal-care-dialysis", labelKey: "renal" },
  { value: "internal-medicine", labelKey: "internal" },
  { value: "laboratory", labelKey: "laboratory" },
  { value: "ultrasound", labelKey: "ultrasound" },
  { value: "referral", labelKey: "referral" },
  { value: "other", labelKey: "other" },
];

export const SERVICE_OPTIONS = {
  en: [
    { value: "renal-care-dialysis", label: "Renal Care and Dialysis" },
    { value: "internal-medicine", label: "Internal Medicine" },
    { value: "laboratory", label: "Laboratory" },
    { value: "ultrasound", label: "Ultrasound" },
    { value: "referral", label: "Referral" },
    { value: "other", label: "Other" },
  ],
  am: [
    { value: "renal-care-dialysis", label: "የኩላሊት ሕክምናና ዳያሊሲስ" },
    { value: "internal-medicine", label: "የውስጥ ሕክምና" },
    { value: "laboratory", label: "ላብራቶሪ" },
    { value: "ultrasound", label: "አልትራሳውንድ" },
    { value: "referral", label: "ሪፈራል" },
    { value: "other", label: "ሌላ" },
  ],
};