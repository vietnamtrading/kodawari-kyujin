/* KODAWARI求人 公開画面の設定（本番用）
   ※試作サーバー（server.py）はこのファイルを使わず、自分で作った /config.js を返す。
   本番で公開する前に、下の2つを入れる。
     apiUrl    … 受付Apps Script（gas/受付）のウェブアプリURL（…/exec）
     publicKey … 管理画面の初期設定で表示される公開鍵（人に見られても問題ない）
   公開先でCSPを付ける場合は connect-src に https://script.google.com https://script.googleusercontent.com を足す。 */
window.KJ_CONFIG = {
  apiUrl: "https://script.google.com/macros/s/AKfycbzPn4VhA-zWnG8uAzH3lC1u4Edy7tX_kJBO0U-rD_FZ5lAultJJ8nujaqevuIaeykCO/exec",
  publicKey: "MIIBojANBgkqhkiG9w0BAQEFAAOCAY8AMIIBigKCAYEAtPBy_1Fv_YHXB4Hue4JnSc3ihcX__grIxa_zfxGwekQyMuP_6UpJqhEGVT2e0rXItL6NsvSF5T1hcpqzukpiaqu_HrB_leCWe4HikchWnB6YgBVuTKQ2pUHMOTgM8yBW0lUyjaJ3ZrUyYmPxPYtyl8DrNsy9kPoG918_Xkc5wHjeOYn_wYc-E0fF2l4YD9UXak5SYtmfRawvptIgSXpZ0wdm0I0dtHNFRYYpsiTq4rr1wHxOqtaCSk0f_9Ev_JsFrB5607O6o1zD0GGoFp2xqKFRrLcTZbhgJQ5kaYo2Kr2AKleiT3mbNPE_PhPzedrxlCq0UPn5P7LaZzGq8lYhbY1tLCBa-wEWKy31zKREziuud--L6fd2BvrCcj27pKvOrZUE2XFtoGv1RGm6SqXYhLMKDIp6wkUUUsh8rq-LN3FFn6AlI9zYg_9qg0ZIJ3X6DWMHp-nJihV8beQnfBqOs5i_nReAn2azg0Mta4DmkVRl0jv0xvLiAqNWIbIhUmz_AgMBAAE",
  facebookPage: "vietnamtrading",
  links: {
    company: "https://www.vietnamtrading.co.jp/company",
    news: "https://www.vietnamtrading.co.jp/news",
    privacy: "https://www.vietnamtrading.co.jp/privacy",
    contact: "https://www.vietnamtrading.co.jp/contact",
    kodawari: {
      ja: "https://www.vietnamtrading.co.jp/kodawari/?lang=ja",
      vi: "https://www.vietnamtrading.co.jp/kodawari/?lang=vi",
      id: "https://www.vietnamtrading.co.jp/kodawari/?lang=id"
    },
    messenger: "https://m.me/vietnamtrading",
    facebook: "https://www.facebook.com/vietnamtrading",
    tiktok: "https://www.tiktok.com/@kodawari.jp",
    youtube: "https://www.youtube.com/@yurisawamurachannel"
  }
};
