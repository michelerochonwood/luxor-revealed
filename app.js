const express = require('express');
const { engine } = require('express-handlebars');

const app = express();

app.engine('hbs', engine({
extname: '.hbs',
defaultLayout: 'mainlayout',
partialsDir: './views/partials'
}));

app.set('view engine', 'hbs');
app.set('views', './views');

app.use(express.static('public'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/', (req, res) => {
res.render('mainviews/main_home_page', {
title: 'Luxor Revealed | Themed Excursions'
});
});

app.get('/sites', (req, res) => {
res.render('mainviews/sites', {
title: 'Ancient Site Tours | Luxor Revealed'
});
});

app.get('/themes', (req, res) => {
res.render('mainviews/theme-page', {
title: 'Themes | Luxor Revealed'
});
});

app.get('/guides', (req, res) => {
res.render('mainviews/guides-page', {
title: 'Guides | Luxor Revealed'
});
});

app.get('/sites2', (req, res) => {
res.render('mainviews/sites-page', {
title: 'Sites | Luxor Revealed'
});
});

app.get('/contact-forms', (req, res) => {
res.render('forms/contact-forms', {
title: 'Custom Excursions | Luxor Revealed'
});
});

app.get('/thank-you', (req, res) => {
res.render('forms/thank-you', {
title: 'Thank You | Luxor Revealed'
});
});

app.get('/reviews', (req, res) => {
res.render('mainviews/reviews', {
title: 'Traveller Reviews | Luxor Revealed'
});
});

app.post('/forms/quick', (req, res) => {
console.log('QUICK FORM');
console.log(req.body);

res.redirect('/thank-you');
});



app.post('/reviews', (req, res) => {
console.log('REVIEW SUBMISSION');
console.log(req.body);

res.redirect('/thank-you');
});

app.post('/forms/questionnaire', (req, res) => {
console.log('QUESTIONNAIRE FORM');
console.log(req.body);

res.redirect('/thank-you');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
console.log(`Luxor Revealed running on http://localhost:${PORT}`);
});
