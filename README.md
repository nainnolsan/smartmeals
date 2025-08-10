# SmartMeals

Una aplicación de comidas inteligentes con integración de Supabase.

## 🚀 Configuración Inicial

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar Supabase

1. Ve a [Supabase](https://supabase.com) y crea un nuevo proyecto
2. Una vez creado, ve a Settings > API
3. Copia tu `URL` y `anon key`
4. Crea un archivo `.env.local` en la raíz del proyecto con:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key
```

### 3. Ejecutar el proyecto

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
SmartMeals/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página principal
│   └── globals.css        # Estilos globales
├── lib/
│   └── supabase.ts        # Configuración del cliente Supabase
├── package.json           # Dependencias del proyecto
├── tsconfig.json          # Configuración de TypeScript
├── tailwind.config.js     # Configuración de Tailwind CSS
└── README.md              # Este archivo
```

## 🔧 Funcionalidades Implementadas

- ✅ Configuración de Supabase
- ✅ Cliente de Supabase configurado
- ✅ Página de prueba de conexión
- ✅ Estructura básica de Next.js 14
- ✅ Tailwind CSS configurado
- ✅ TypeScript configurado

## 📝 Próximos Pasos

1. **Crear tablas en Supabase**: Define la estructura de tu base de datos
2. **Implementar autenticación**: Usa Supabase Auth
3. **Crear componentes**: Desarrolla la interfaz de usuario
4. **Implementar funcionalidades**: Añade las características específicas de tu app

## 🛠️ Tecnologías Utilizadas

- **Next.js 14** - Framework de React
- **Supabase** - Backend como servicio
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de CSS
- **React** - Biblioteca de UI

## 📚 Recursos Útiles

- [Documentación de Supabase](https://supabase.com/docs)
- [Documentación de Next.js](https://nextjs.org/docs)
- [Documentación de Tailwind CSS](https://tailwindcss.com/docs)

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request 