require('dotenv').config();
const path = require('path');
const express = require('express');
const {
  ensureSchema,
  seedProductsIfEmpty,
  getProducts,
  getTemplates,
  getTemplateById,
  createTemplate
} = require('./db');

const app = express();
const port = Number(process.env.PORT || 3000);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '..', 'public')));

const allowedSizes = new Set(['A3', 'A4', 'A5']);

app.get('/', async (req, res, next) => {
  try {
    const [products, templates] = await Promise.all([getProducts(), getTemplates()]);
    res.render('index', {
      products,
      templates,
      message: req.query.message || ''
    });
  } catch (error) {
    next(error);
  }
});

app.post('/templates', async (req, res, next) => {
  try {
    const template = {
      template_name: (req.body.template_name || '').trim(),
      title: (req.body.title || '').trim(),
      subtitle: (req.body.subtitle || '').trim(),
      accent_color: (req.body.accent_color || '#1e40af').trim(),
      show_price: req.body.show_price ? 1 : 0,
      printer_name: (req.body.printer_name || '').trim()
    };

    if (!template.template_name || !template.title) {
      return res.redirect('/?message=' + encodeURIComponent('Template name si titlul sunt obligatorii.'));
    }

    await createTemplate(template);
    res.redirect('/?message=' + encodeURIComponent(`Template "${template.template_name}" a fost salvat.`));
  } catch (error) {
    if (error && error.code === 'ER_DUP_ENTRY') {
      return res.redirect('/?message=' + encodeURIComponent('Exista deja un template cu acest nume.'));
    }
    next(error);
  }
});

app.get('/poster/:templateId/:productId/:size', async (req, res, next) => {
  try {
    const templateId = Number(req.params.templateId);
    const productId = Number(req.params.productId);
    const size = (req.params.size || '').toUpperCase();

    if (!allowedSizes.has(size)) {
      return res.status(400).send('Dimensiune invalida. Foloseste A3, A4 sau A5.');
    }

    const [template, products] = await Promise.all([getTemplateById(templateId), getProducts()]);
    const product = products.find((p) => p.id === productId);

    if (!template || !product) {
      return res.status(404).send('Template sau produs inexistent.');
    }

    res.render('poster', { template, product, size });
  } catch (error) {
    next(error);
  }
});

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('Eroare interna. Verifica logurile serverului.');
});

(async () => {
  try {
    await ensureSchema();
    await seedProductsIfEmpty();

    app.listen(port, () => {
      console.log(`Server pornit pe http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Nu pot porni aplicatia:', error.message);
    process.exit(1);
  }
})();
