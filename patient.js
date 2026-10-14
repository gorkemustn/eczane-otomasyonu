class Patient {
  constructor(firstName, lastName, age, hasPrescription) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.hasPrescription = hasPrescription;
  }

  fullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  isAdult() {
    return this.age >= 18;
  }
}

const pharmacy = {
  name: "Belek Eczanesi",
  phone: "0242 555 12 34",
  city: "Antalya",
  contactInfo() {
    return `${this.name} - ${this.city} - Tel: ${this.phone}`;
  },
};

const welcome = () => {
  writeOutput("Eczane Otomasyon Sistemine Hoş Geldiniz.");
  writeOutput(pharmacy.contactInfo());
};

welcome();
