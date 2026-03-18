# Language-to-Sign Translator 🤟

A modern web application that bridges the communication gap between hearing individuals and the deaf or hard-of-hearing community through real-time translation to sign language.

## ✨ Features

### Core Functionality
- **Text-to-Sign Translation**: Convert written text to sign language animations
- **Voice-to-Sign Translation**: Real-time speech recognition and translation
- **Multi-Language Support**: 
  - American Sign Language (ASL)
  - Indian Sign Language (ISL)

### Advanced Features
- **Translation History**: Automatically saves your recent translations (up to 20 items)
- **Download & Share**: 
  - Download translations as text files
  - Copy translations to clipboard
- **Smart Phrase Detection**: Recognizes common phrases like "what is your name", "thank you", etc.
- **Playback Speed Control**: Adjust sign animation speed (Slow/Normal/Fast)
- **Dark Mode Support**: Toggle between light and dark themes

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or pnpm package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd language-sign-translator
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎯 Usage

### Text Translation
1. Select the "Text Input" tab
2. Choose your preferred sign language (ASL/ISL)
3. Type your message in the text area
4. Click "Translate" to see the sign language animations

### Voice Translation
1. Select the "Voice Input" tab
2. Choose your preferred sign language (ASL/ISL)
3. Click the microphone button to start recording
4. Speak your message
5. Click "Translate" to see the sign language animations

### Managing History
- Click "Show History" to view your recent translations
- Click on any history item to restore it
- Download individual translations from history
- Clear all history with one click

### Playback Controls
- Use the speed slider to adjust animation speed
- Navigate between signs using Previous/Next buttons
- Use "Play All" to automatically cycle through all signs

## 🛠️ Tech Stack

- **Framework**: Next.js 15.2.4
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **Date Handling**: date-fns

## 📁 Project Structure

```
language-sign-translator/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── layout.tsx         # Root layout
│   ├── about/             # About page
│   └── learn/             # Learn signs page
├── components/            # React components
│   ├── translator.tsx     # Main translator component
│   ├── sign-display.tsx   # Sign animation display
│   ├── translation-history.tsx  # History panel
│   └── ui/               # UI components (shadcn)
├── lib/                   # Utility functions
│   ├── translator.ts      # Translation logic
│   ├── sign-database.ts   # Sign GIF database
│   ├── download-utils.ts  # Download/copy utilities
│   └── types.ts          # TypeScript types
├── hooks/                 # Custom React hooks
│   └── use-translation-history.ts
└── public/               # Static assets
    └── signs/            # Sign language GIF files
        ├── asl/          # ASL signs
        └── isl/          # ISL signs
```

## 🎨 Features in Detail

### Smart Phrase Detection
The translator intelligently recognizes common phrases and treats them as single signs:
- "what is your name"
- "thank you"
- "i am fine"
- "nice to meet you"
- And many more...

### Translation History
- Automatically saves up to 20 recent translations
- Stored in browser's localStorage
- Persists across sessions
- Each entry includes:
  - Original text
  - Translated signs
  - Language used
  - Timestamp

### Download Options
- **Text Format**: Human-readable text file with all translation details
- **Copy to Clipboard**: Quick copy for sharing

## 🔧 Configuration

### Adding New Signs
To add new sign animations:

1. Add GIF files to `public/signs/asl/` or `public/signs/isl/`
2. Update `lib/sign-database.ts`:

```typescript
const signGifs: SignDatabase = {
  asl: {
    // Add your new sign
    newsign: "/signs/asl/newsign.gif",
  },
  // ...
}
```

### Adding New Phrases
Update the `COMMON_PHRASES` array in `lib/translator.ts`:

```typescript
const COMMON_PHRASES = [
  "your new phrase",
  // ...
]
```

## 🌐 Browser Support

- Chrome/Edge (recommended for voice input)
- Firefox
- Safari
- Opera

**Note**: Voice input requires browser support for Web Speech API.

## 🔧 Troubleshooting

### Sign Images Not Loading

If sign language GIF images are not displaying:

1. **Clear Browser Cache**:
   - Press `Ctrl + Shift + Delete` (Windows) or `Cmd + Shift + Delete` (Mac)
   - Clear cached images and files
   - Reload the page

2. **Check File Exists**:
   - Verify the GIF file exists in `public/signs/asl/` or `public/signs/isl/`
   - File names should be lowercase and match the database entries

3. **Restart Dev Server**:
   ```bash
   # Stop the server (Ctrl+C)
   # Then restart
   npm run dev
   ```

4. **Hard Refresh**:
   - Press `Ctrl + F5` (Windows) or `Cmd + Shift + R` (Mac)

5. **Check Console**:
   - Open browser DevTools (F12)
   - Check Console tab for errors
   - Check Network tab to see if images are loading

### Common Issues

- **404 Errors**: File path in `lib/sign-database.ts` doesn't match actual file
- **Broken Images**: GIF file may be corrupted - try re-downloading
- **Slow Loading**: Large GIF files may take time - check file size

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Developer

Created by Danish Qureshi

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 🙏 Acknowledgments

- Sign language GIF resources
- The deaf and hard-of-hearing community for inspiration
- Open source community for amazing tools and libraries

---

Made with ❤️ to bridge communication gaps
