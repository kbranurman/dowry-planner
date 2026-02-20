export const STORAGE_KEY = "dowryPlannerStateV3";

export const CATEGORY_OPTIONS = [
  "Mutfak",
  "Beyaz Esya",
  "Elektronik",
  "Yatak Odasi",
  "Banyo",
  "Ev Tekstili",
  "Depolama ve Duzen",
  "Dekorasyon",
  "Diger"
];

export const LIST_DEFINITIONS = [
  {
    id: "required",
    title: "Zorunlu Liste",
    caption: "Temel çeyiz ihtiyaçları (evin ilk gününden kullanılacak)"
  },
  {
    id: "detailed",
    title: "Detaylı Liste",
    caption: "Konfor ve düzen artıran tamamlayıcı kalemler"
  }
];

export const REQUIRED_ITEMS = [
  ["Tencere seti", ["Çelik 7 parça", "Granit set"]],
  ["Tava seti", ["Döküm", "Yapışmaz granit"]],
  ["Çatal-kaşık-bıçak seti", ["84 parça", "12 kişilik"]],
  ["Yemek takımı", ["6 kişilik", "12 kişilik"]],
  ["Kahvaltı takımı", ["6 kişilik", "Porselen sade set"]],
  ["Çaydanlık veya çay makinesi", ["Çelik çaydanlık", "Elektrikli çay makinesi"]],
  ["Su ısıtıcısı (kettle)", ["Cam gövdeli", "Paslanmaz çelik"]],
  ["Tost makinesi", ["Karaca Future", "Arzum AR2034"]],
  ["Türk kahvesi makinesi", ["Arzum Okka", "Fakir Kaave"]],
  ["Elektrikli süpürge", ["Dikey", "Toz torbalı"]],
  ["Ütü ve ütü masası", ["Kazanlı ütü", "Buharlı ütü"]],
  ["Nevresim takımı (en az 2)", ["Pamuk saten", "Ranforce"]],
  ["Yorgan-yastık seti", ["Mikrofiber", "Doğal pamuk"]],
  ["Havlu seti", ["Banyo havlusu", "El-yüz havlusu"]],
  ["Bornoz seti", ["2'li set", "4 mevsim pamuk"]],
  ["Saklama kabı seti", ["Cam kapaklı", "Vakumlu"]],
  ["Temizlik seti", ["Kova-paspas", "Mikrofiber set"]]
];

export const DETAILED_ITEMS = [
  ["Blender seti", ["El blenderı", "Çırpıcılı set"]],
  ["Mutfak şefi", ["Stand mikser", "Hamur yoğurma aparatlı"]],
  ["Airfryer / fritöz", ["5L", "8L çift hazne"]],
  ["Filtre kahve makinesi", ["Termos hazneli", "Programlanabilir"]],
  ["Mikrodalga", ["20L", "Izgara özellikli"]],
  ["Kek-börek kalıpları", ["Kelepçeli", "Silikon set"]],
  ["Sunum tabakları", ["Stoneware", "Porselen oval"]],
  ["Misafir yemek takımı", ["12 kişilik", "İnce porselen"]],
  ["Runner ve masa tekstili", ["Leke tutmaz", "Keten"]],
  ["Yatak örtüsü", ["Çift kişilik", "Pike seti"]],
  ["Yastık-kırlent seti", ["Dekoratif", "Ortopedik destek"]],
  ["Çekmece içi düzenleyici", ["Modüler", "Bölmeli"]],
  ["Banyo organizerleri", ["Duş rafı", "Kirli sepeti"]],
  ["Valiz seti", ["3'lü hardcase", "Kumaş valiz"]],
  ["Dikiş/onarım seti", ["Mini set", "Geniş aksesuar seti"]],
  ["Dekoratif aydınlatma", ["Abajur", "LED ışık zinciri"]]
];

export const DEFAULT_STEPS = [
  ["Nikah dairesi ve tarih planı oluştur", "İlçe belediyesinin evlendirme biriminden uygun tarihleri öğrenip ön plan yap.", "Yasal"],
  ["Kimlik ve fotoğraf evraklarını hazırla", "T.C. kimlik kartı, fotokopi ve belediyenin istediği sayıda vesikalık fotoğrafı tamamla.", "Yasal"],
  ["Sağlık raporlarını al", "Aile hekiminden evlilik için sağlık raporlarını al; bazı belediyeler süre sınırı uygular.", "Yasal"],
  ["Başvuruyu birlikte yap", "Tarafların birlikte başvurması beklenir; birlikte gidemiyorsan noter onaylı vekalet koşulunu kontrol et.", "Yasal"],
  ["İkamet dışı nikah için izin belgesini kontrol et", "Farklı belediyede nikah kıyacaksan evlenme izin belgesi gerekliliğini teyit et.", "Yasal"],
  ["Yaş ve medeni durum koşullarını doğrula", "Yaş sınırları ve özel durumlarda gerekli ebeveyn/mahkeme onayı şartlarını belediye ile netleştir.", "Yasal"],
  ["Söz/nişan ve aile organizasyon takvimini netleştir", "Aile toplantısı, nişan ve nikah günlerini tek takvimde toplayıp çakışmaları kapat.", "Organizasyon"],
  ["Düğün mekanı ve hizmet sağlayıcıları seç", "Mekan, foto-video, müzik ve gelinlik/damatlık gibi ana hizmetleri tarihleriyle kesinleştir.", "Organizasyon"],
  ["Misafir listesi, davetiye ve oturma planını hazırla", "Önce ana listeyi çıkar, sonra davetiye süreci ve masa düzenini adım adım tamamla.", "Organizasyon"],
  ["Son 1 ay kontrol listesi yap", "Evrakların geçerliliği, ödeme planları, prova ve teslim tarihlerini son kez doğrula.", "Kontrol"]
];
