# ضَريبك AI — DHARIBAK AI

واجهة أولية باستخدام Next.js وReact وTypeScript.

## التشغيل
1. ثبّت Node.js LTS.
2. افتح مجلد المشروع في VS Code أو Terminal.
3. نفّذ:
   ```bash
   npm install
   npm run dev
   ```
4. افتح http://localhost:3000

## GitHub
أنشئ Repository جديدًا، ثم نفّذ من داخل مجلد المشروع:
```bash
git init
git add .
git commit -m "Initial DHARIBAK AI website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/dharibak-ai.git
git push -u origin main
```
استبدل YOUR-USERNAME باسم حسابك ورابط المستودع الصحيح.

## Vercel
1. سجّل الدخول إلى Vercel باستخدام GitHub.
2. اختر Add New ثم Project.
3. استورد مستودع `dharibak-ai`.
4. اترك إعدادات Next.js الافتراضية واضغط Deploy.
5. سيظهر رابط الموقع بعد اكتمال النشر، وكل تحديث إلى main سيُنشر تلقائيًا.

## حدود النسخة
هذه واجهة MVP تجريبية. نموذج الأسئلة لا يقرر الأهلية القانونية ولا يطبق قانون 6/2025. لوحة المؤشرات ورسومها توضيحية وليست بيانات فعلية. قبل الاستخدام الحقيقي يجب ربط Supabase وn8n ومحرك قواعد حتمي موثق ومراجع قانونيًا.

لا تضف مفاتيح سرية إلى GitHub أو إلى كود الواجهة. أضف متغيرات البيئة من إعدادات Vercel عند ربط الخدمات.
