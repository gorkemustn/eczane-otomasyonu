function calculateSubtotal(price, quantity) {
  return price * quantity;
}

const calculateTax = (amount) => amount * 0.1;

const calculateDiscount = (amount, rate = 0.05) => amount * rate;

const sales = new Map();
const patients = new Set();

function sellMedicine() {
  const firstName = document.getElementById("firstName").value;
  const lastName = document.getElementById("lastName").value;
  const age = Number(document.getElementById("age").value);
  const medicineNo = Number(document.getElementById("medicineNo").value);
  const quantity = Number(document.getElementById("quantity").value);
  const hasPrescription = document.getElementById("hasPrescription").checked;

  const patient = new Patient(firstName, lastName, age, hasPrescription);
  const medicine = findMedicine(medicineNo);

  writeOutput("=== SATIŞ DETAYLARI ===");
  writeOutput("Hasta: " + patient.fullName());

  if (!patient.isAdult()) {
    writeOutput("Durum: Reddedildi (18 yaşından küçükler ilaç satın alamaz)");
    return;
  }
  if (!medicine) {
    writeOutput("Durum: Reddedildi (İlaç bulunamadı)");
    return;
  }
  if (medicine.prescriptionRequired && !patient.hasPrescription) {
    writeOutput("Durum: Reddedildi (Bu ilaç reçeteli, reçete gerekli)");
    return;
  }
  if (medicine.stock < quantity) {
    writeOutput("Durum: Reddedildi (Yeterli stok yok, stok: " + medicine.stock + ")");
    return;
  }

  const subtotal = calculateSubtotal(medicine.price, quantity);
  const tax = calculateTax(subtotal);
  const discount = calculateDiscount(subtotal);

  medicine.stock = medicine.stock - quantity;
  const soldBoxes = sales.get(medicine.name) || 0;
  sales.set(medicine.name, soldBoxes + quantity);
  patients.add(patient.fullName());

  writeOutput("İlaç: " + medicine.name + " (" + medicine.category + ")");
  writeOutput("Adet: " + quantity + " kutu");
  writeOutput("Durum: Onaylandı");
  writeOutput("Ara Toplam: $" + subtotal);
  writeOutput("KDV: $" + tax);
  writeOutput("İndirim: $" + discount);
  writeOutput("Genel Toplam: $" + (subtotal + tax - discount));
  writeOutput("Kalan Stok: " + medicine.stock);
}

function listSales() {
  writeOutput("=== SATILAN İLAÇLAR ===");
  if (sales.size === 0) {
    writeOutput("Henüz satış yapılmadı.");
    return;
  }
  sales.forEach((soldBoxes, medicineName) => {
    writeOutput(medicineName + " -> " + soldBoxes + " kutu");
  });
  writeOutput("Satılan İlaç Çeşidi: " + sales.size);
  writeOutput("Farklı Hasta Sayısı: " + patients.size);
}
