const writeOutput = (message) => {
  console.log(message);
  document.getElementById("output").textContent += message + "\n";
};

class Medicine {
  constructor(no, name, category, price, stock, prescriptionRequired) {
    this.no = no;
    this.name = name;
    this.category = category;
    this.price = price;
    this.stock = stock;
    this.prescriptionRequired = prescriptionRequired;
  }

  getInfo() {
    const prescriptionStatus = this.prescriptionRequired ? "Reçeteli" : "Reçetesiz";
    return `İlaç ${this.no} - ${this.name} (${this.category}) - ${prescriptionStatus} - Fiyat: $${this.price} - Stok: ${this.stock}`;
  }
}

const medicines = [
  new Medicine(1, "Parol", "Ağrı Kesici", 5, 50, false),
  new Medicine(2, "Majezik", "Ağrı Kesici", 8, 30, false),
  new Medicine(3, "Augmentin", "Antibiyotik", 15, 20, true),
  new Medicine(4, "Ventolin", "Solunum", 12, 10, true),
  new Medicine(5, "Supradyn", "Vitamin", 10, 40, false),
];

function listMedicinesInStock() {
  writeOutput("--- STOKTAKİ İLAÇ LİSTESİ ---");
  for (const medicine of medicines) {
    if (medicine.stock > 0) {
      writeOutput(medicine.getInfo());
    }
  }
}

function findMedicine(no) {
  return medicines.find((medicine) => medicine.no === no); // Returns undefined if not found
}

listMedicinesInStock();
