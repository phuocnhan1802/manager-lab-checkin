// Điền 2 giá trị lấy ở Supabase > Project Settings > API Keys (Project URL và Publishable key).
// Publishable/anon key được phép công khai: bảng dữ liệu đã khoá, chỉ gọi được các hàm check-in.
window.CHECKIN_CONFIG = {
  supabaseUrl: 'https://lyyuqdzmwciipfftvzoj.supabase.co',
  supabaseKey: 'sb_publishable_hU-G9nZqBcFZC2L1k792-A_2NhKBVpe',
  eventTitle: 'Manager Lab #1 - Performance Review'
};

window.rpc = function (fn, args) {
  var c = window.CHECKIN_CONFIG;
  var headers = { 'Content-Type': 'application/json', 'apikey': c.supabaseKey };
  if (/^eyJ/.test(c.supabaseKey)) headers.Authorization = 'Bearer ' + c.supabaseKey; // key kiểu cũ (JWT)
  return fetch(c.supabaseUrl.replace(/\/+$/, '') + '/rest/v1/rpc/' + fn, {
    method: 'POST', headers: headers, body: JSON.stringify(args || {})
  }).then(function (r) {
    return r.text().then(function (t) {
      var d = null;
      try { d = t ? JSON.parse(t) : null; } catch (e) { d = { message: t }; }
      if (!r.ok) throw new Error((d && (d.message || d.error)) || ('Lỗi máy chủ (' + r.status + ')'));
      return d;
    });
  });
};
