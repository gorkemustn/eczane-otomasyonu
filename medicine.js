// Obje Yönelimli Programlama: class ile bir "İlaç" kalıbı tanımlıyoruz.
// Her yeni ilaç bu kalıptan (new Ilac(...)) üretilen bir objedir.
class Ilac {
  constructor(no, ad, kategori, fiyat, stok, receteli) {
    this.no = no;
    this.ad = ad;
    this.kategori = kategori;
    this.fiyat = fiyat;
    this.stok = stok;
    this.receteli = receteli;
  }

  // Metot: objeye ait fonksiyon
  bilgiGetir() {
    const receteDurumu = this.receteli ? "Reçeteli" : "Reçetesiz";
    return `İlaç ${this.no} - ${this.ad} (${this.kategori}) - ${receteDurumu} - Fiyat: $${this.fiyat} - Stok: ${this.stok}`;
  }
}

// İlaç objelerinden oluşan liste
const ilaclar = [
  new Ilac(1, "Parol", "Ağrı Kesici", 5, 50, false),
  new Ilac(2, "Majezik", "Ağrı Kesici", 8, 30, false),
  new Ilac(3, "Augmentin", "Antibiyotik", 15, 20, true),
  new Ilac(4, "Ventolin", "Solunum", 12, 10, true),
  new Ilac(5, "Supradyn", "Vitamin", 10, 40, false),
];

// Fonksiyon tanımlama
function stoktakiIlaclariListele() {
  console.log("--- STOKTAKİ İLAÇ LİSTESİ ---");
  for (const ilac of ilaclar) {
    if (ilac.stok > 0) {
      console.log(ilac.bilgiGetir());
    }
  }
}

// Parametre alan ve değer döndüren fonksiyon
function ilacBul(no) {
  return ilaclar.find((ilac) => ilac.no === no); // Bulamazsa undefined döner
}

// Fonksiyon çağırma
stoktakiIlaclariListele();
