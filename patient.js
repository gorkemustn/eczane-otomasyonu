// Hasta objesi için class
class Hasta {
  constructor(ad, soyad, yas, receteVar) {
    this.ad = ad;
    this.soyad = soyad;
    this.yas = yas;
    this.receteVar = receteVar;
  }

  tamAd() {
    return `${this.ad} ${this.soyad}`;
  }

  // İlaç satın alabilmek için 18 yaşından büyük olmak gerekir.
  resitMi() {
    return this.yas >= 18;
  }
}

// Arrow fonksiyon (parametresiz)
const hosGeldin = () => console.log("Eczane Otomasyon Sistemine Hoş Geldiniz.");

hosGeldin();
