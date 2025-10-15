# Vue Component Library

A Vue.js component built for integration into any web page (not just SPAs).

## Project Structure

```
my-vue-component/
├── src/
│   ├── components/
│   │   └── MyComponent.vue    # Your main component
│   ├── index.js                # Library entry point
│   └── main.js                 # Development entry (not bundled)
├── dist/                       # Built files (created after build)
├── index.html                  # Development page
├── vite.config.js              # Build configuration
└── package.json
```

## Setup Instructions

### 1. Initialize the Project

```bash
# Create project directory
mkdir my-vue-component
cd my-vue-component

# Copy all the files I provided into this directory

# Install dependencies
npm install
```

### 2. Development

```bash
# Start development server
npm run dev
```

This will start a local server (usually at http://localhost:5173) where you can develop and test your component in real-time.

### 3. Build for Production

```bash
# Build the library
npm run build
```

This creates the `dist/` folder with:
- `my-vue-component.es.js` - ES module build
- `my-vue-component.umd.js` - UMD build (works with script tags)
- `style.css` - Component styles

## Integration into Web Pages

After building, copy the `dist/` folder to your website and use one of these integration methods:

### Option A: Script Tag (Simplest)

```html
<!DOCTYPE html>
<html>
<head>
  <script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
  <link rel="stylesheet" href="./dist/style.css">
</head>
<body>
  <div id="app"></div>
  
  <script src="./dist/my-vue-component.umd.js"></script>
  <script>
    const { createApp } = Vue;
    const { MyComponent } = MyVueComponent;
    
    createApp(MyComponent).mount('#app');
  </script>
</body>
</html>
```

### Option B: ES Modules (Modern)

```html
<script type="module">
  import { createApp } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';
  import { MyComponent } from './dist/my-vue-component.es.js';
  
  createApp(MyComponent).mount('#app');
</script>
```

## Customizing Your Component

### Edit the Component

Open `src/components/MyComponent.vue` and modify:
- **Template**: The HTML structure
- **Script**: Props, data, methods, lifecycle hooks
- **Style**: Component styling (scoped by default)

### Add More Components

1. Create new `.vue` files in `src/components/`
2. Export them in `src/index.js`:

```javascript
import MyComponent from './components/MyComponent.vue'
import AnotherComponent from './components/AnotherComponent.vue'

export { MyComponent, AnotherComponent }
```

### Pass Props from HTML

```javascript
createApp(MyComponent, {
  title: 'Custom Title',
  message: 'Custom message'
}).mount('#app');
```

### Handle Events

```javascript
const app = createApp({
  components: { MyComponent },
  template: '<MyComponent @counter-updated="handleUpdate" />',
  methods: {
    handleUpdate(count) {
      console.log('Counter:', count);
    }
  }
});
app.mount('#app');
```

## Configuration Options

### Change Library Name

Edit `vite.config.js`:

```javascript
lib: {
  name: 'YourLibraryName',  // Global variable name
  fileName: (format) => `your-library-name.${format}.js`
}
```

Also update `package.json` name field.

### Add External Dependencies

If you use external libraries, add them to `vite.config.js`:

```javascript
external: ['vue', 'axios', 'lodash'],
output: {
  globals: {
    vue: 'Vue',
    axios: 'axios',
    lodash: '_'
  }
}
```

## Tips

- **Development**: Use `npm run dev` for hot-reload during development
- **Testing**: The `index.html` file is only for development testing
- **CSS**: Styles are automatically extracted to `dist/style.css`
- **Multiple Instances**: You can mount the same component multiple times on one page
- **No Vue CLI needed**: This setup uses Vite, which is faster and simpler

## Next Steps

1. Customize `MyComponent.vue` for your needs
2. Add more components as needed
3. Build with `npm run build`
4. Deploy the `dist/` folder to your website
5. Integrate using the examples provided

Happy coding! 🚀