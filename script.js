var ism = prompt("Ismingizni kiriting:");

if (ism === null || ism.trim() === "") {
  alert("Ism kiriting!");
} 
else if (ism.trim().length < 3) {
  alert("Ism juda qisqa!");
} 
else {
  var sabab = prompt("Nima uchun institutga kirmoqchisiz?");

  if (sabab === null || sabab.trim() === "") {
    alert("Sabab kiritilmadi!");
  }
  else {
    var soz = prompt("Qaysi universitetga:");

    if (soz !== null && soz.trim() !== "") {
      var yangiSoz = soz.trim().replace(/universitet/gi, "Alicode");

      alert(
        "Ism: " + ism.trim() +
        "\nSabab: " + sabab.trim() +
        "\nNatija: " + yangiSoz
      );
    } else {
      alert("Universitet nomi yozilmadi !");
    }
  }
}
