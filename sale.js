// Parametre alan ve değer döndüren klasik fonksiyon
function araToplamHesapla(fiyat, adet) {
  return fiyat * adet;
}

// Arrow fonksiyon: tek satırda değer döndürür (return yazmaya gerek yok)
const kdvHesapla = (tutar) => tutar * 0.1;

// Varsayılan (default) parametre: indirim oranı verilmezse %5 kullanılır
const indirimHesapla = (tutar, oran = 0.05) => tutar * oran;

// Butona basıldığında çalışan ana fonksiyon
function satisYap() {
  const ad = document.getElementById("ad").value;
  const soyad = document.getElementById("soyad").value;
  const yas = Number(document.getElementById("yas").value);
  const ilacNo = Number(document.getElementById("ilacNo").value);
  const adet = Number(document.getElementById("adet").value);
  const receteVar = document.getElementById("recete").checked;

  const hasta = new Hasta(ad, soyad, yas, receteVar);
  const ilac = ilacBul(ilacNo);

  console.log("=== SATIŞ DETAYLARI ===");
  console.log("Hasta: " + hasta.tamAd());

  if (!hasta.resitMi()) {
    console.log("Durum: Reddedildi (18 yaşından küçükler ilaç satın alamaz)");
    return;
  }
  if (!ilac) {
    console.log("Durum: Reddedildi (İlaç bulunamadı)");
    return;
  }
  if (ilac.receteli && !hasta.receteVar) {
    console.log("Durum: Reddedildi (Bu ilaç reçeteli, reçete gerekli)");
    return;
  }
  if (ilac.stok < adet) {
    console.log("Durum: Reddedildi (Yeterli stok yok, stok: " + ilac.stok + ")");
    return;
  }

  const araToplam = araToplamHesapla(ilac.fiyat, adet);
  const kdv = kdvHesapla(araToplam);
  const indirim = indirimHesapla(araToplam);

  ilac.stok = ilac.stok - adet; // Satılan kutular stoktan düşülür

  console.log("İlaç: " + ilac.ad + " (" + ilac.kategori + ")");
  console.log("Adet: " + adet + " kutu");
  console.log("Durum: Onaylandı");
  console.log("Ara Toplam: $" + araToplam);
  console.log("KDV: $" + kdv);
  console.log("İndirim: $" + indirim);
  console.log("Genel Toplam: $" + (araToplam + kdv - indirim));
  console.log("Kalan Stok: " + ilac.stok);
}
