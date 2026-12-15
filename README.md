# Bridge SNI list

Server names (SNI) that Free WARP in [Bridge](https://github.com/m4hdisa/Bridge-app) can try when the network cuts a WARP tunnel because of the name it shows. Bridge for Windows and Android read this list, so new names reach users without an update.

- `sni.txt`: the list, one host name per line, best first. This is the file the apps read.
- `candidates.txt`: the names that are checked, picked by hand. Add names here.
- `check.mjs`: the daily check.

Once a day a GitHub Action asks Cloudflare's WARP addresses for each name and keeps those that answer with a valid certificate for it: only a site Cloudflare serves can carry a WARP tunnel. If most names suddenly fail, the old list stays.

The list has close to 500 names, the most the apps read. Names that got through on an Iranian line come first, then well-known foreign sites of every kind, picked from sites that open from inside Iran in [OONI](https://explorer.ooni.org)'s public measurements. Iranian sites come last: none of them carried a tunnel when tried in December 2026. A scan stops at the first few names that work, or after about 8 minutes, and the next one goes further down the list.

The check runs outside Iran, so **being on the list doesn't mean a name gets through your network**. Bridge tries the names on your own connection, with real tunnels, and keeps the ones that work. The sites have nothing to do with Bridge, and no traffic goes to them.

To suggest a name, open an issue with the name, your internet provider and whether it worked.

---

<div dir="rtl">

# فهرست SNI برای Bridge

نام‌هایی (SNI) که WARP رایگان در [Bridge](https://github.com/m4hdisa/Bridge-app) می‌تواند امتحان کند، وقتی شبکه تونل WARP را به خاطر نامی که نشان می‌دهد قطع می‌کند. Bridge ویندوز و اندروید این فهرست را می‌خوانند، پس نام‌های تازه بدون نیاز به آپدیت برنامه به کاربران می‌رسد.

- `sni.txt`: خود فهرست، هر خط یک نام، بهترین‌ها اول. برنامه‌ها همین فایل را می‌خوانند.
- `candidates.txt`: نام‌هایی که بررسی می‌شوند و دستی انتخاب شده‌اند. نام تازه را اینجا اضافه کنید.
- `check.mjs`: بررسی روزانه.

هر روز یک GitHub Action هر نام را از آدرس‌های WARP کلادفلر می‌پرسد و فقط آن‌هایی را نگه می‌دارد که با گواهی معتبر جواب می‌دهند، چون فقط سایتی که پشت Cloudflare باشد می‌تواند تونل WARP را رد کند.

فهرست نزدیک ۵۰۰ نام دارد، یعنی بیشترین تعدادی که برنامه‌ها می‌خوانند. نام‌هایی که روی اینترنت ایران سالم بودند اول می‌آیند و بعد سایت‌های شناخته‌شده‌ی خارجی از هر نوع، از میان سایت‌هایی که طبق اندازه‌گیری‌های عمومی [OONI](https://explorer.ooni.org) از داخل ایران باز می‌شوند. سایت‌های ایرانی آخر هستند، چون در آزمایش دسامبر ۲۰۲۶ هیچ‌کدام تونل را رد نکردند. هر اسکن با پیدا شدن چند نام سالم یا بعد از حدود ۸ دقیقه تمام می‌شود و اسکن بعدی پایین‌تر فهرست می‌رود.

این بررسی خارج از ایران انجام می‌شود، پس **بودن یک نام در فهرست یعنی قابل استفاده است، نه اینکه حتماً از شبکه‌ی شما رد می‌شود**. Bridge نام‌ها را با تونل واقعی روی اینترنت خودتان امتحان می‌کند و سالم‌ها را نگه می‌دارد. این سایت‌ها هیچ ربطی به Bridge ندارند و ترافیکی به آن‌ها نمی‌رود.

برای پیشنهاد نام تازه یک issue باز کنید و نام، اپراتور اینترنت و نتیجه را بنویسید.

</div>
