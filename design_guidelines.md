# Design Guidelines: English Flashcard Learning Application

## Design Approach
**Reference-Based Approach**: Drawing from Duolingo's gamified learning interface and Anki's flashcard functionality, combined with the dark-themed aesthetic from the provided reference image. The design prioritizes focused learning with minimal distractions and clear visual hierarchy.

## Core Design Elements

### Typography Hierarchy
**Font Family**: 
- Primary: 'Inter' or 'DM Sans' for UI elements (Google Fonts)
- Secondary: 'Merriweather' or 'Lora' for vocabulary words to enhance readability

**Font Sizes & Weights**:
- Vocabulary Word (Front): text-4xl to text-5xl, font-bold
- Vietnamese Translation: text-2xl, font-medium
- English Definition: text-lg, font-normal
- Example Sentences: text-base, font-light, italic
- UI Labels: text-sm, font-medium
- Progress Counter: text-xs, font-medium

### Layout System
**Spacing Scale**: Tailwind units of 4, 6, 8, 12, 16, 24 (p-4, gap-6, mb-8, etc.)

**Container Structure**:
- Main viewport: Full height (min-h-screen) with centered content
- Flashcard container: max-w-2xl, centered with mx-auto
- Card padding: p-8 to p-12 for comfortable reading space
- Section gaps: space-y-6 for vertical rhythm

### Component Library

#### 1. Flashcard Component
**Structure**:
- 3D flip animation container with perspective effect
- Front face: Large vocabulary word, pronunciation guide (IPA), word type (noun/verb/adj)
- Back face: Vietnamese translation (prominent), English definition, 2-3 example sentences with highlighted vocabulary word
- Minimum height: 400px to accommodate content without cramping
- Rounded corners: rounded-2xl for modern feel
- Subtle elevation with shadow-2xl

#### 2. Input Practice Field
**Layout**:
- Positioned below flashcard with mt-8
- Full-width text input with large text (text-xl)
- Placeholder text: "Nhập từ tiếng Anh..." (Vietnamese instruction)
- Input styling: px-6 py-4, rounded-xl, border styling with focus states
- Character counter on the right side showing input length

#### 3. Navigation Controls
**Card Navigation**:
- "Next" button: Large, prominent (px-8 py-4), rounded-lg, positioned bottom-right
- "Previous" button: Secondary styling, positioned bottom-left
- Flip trigger: Entire card is clickable + dedicated flip icon button top-right corner
- Keyboard shortcuts indicated: Space to flip, Arrow keys to navigate

#### 4. Progress Tracking
**Elements**:
- Top bar with session stats: "Đã ôn X lần", "Thẻ Y/Z"
- Linear progress bar (h-2, rounded-full) showing cards completed
- Small celebration animation when completing milestones (every 10 cards)

#### 5. Deck Selection Interface
**Layout**:
- Grid of topic cards: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Each topic card shows: Icon, topic name, card count, completion percentage
- Card styling: p-6, rounded-xl, hover lift effect (subtle transform)
- Topics: Daily Vocabulary, Business English, IELTS Prep, Phrasal Verbs, etc.

#### 6. Settings Panel
**Slide-in Drawer**:
- Toggle between Vietnamese→English or English→Vietnamese mode
- Auto-flip timer option (5s, 10s, 15s, Off)
- Audio pronunciation toggle (text-to-speech)
- Difficulty filter: Beginner, Intermediate, Advanced
- Review mode: New cards, Due for review, All cards

### Interaction Patterns

**Card Flip Animation**:
- 600ms duration with ease-in-out timing
- Rotate on Y-axis (rotateY 180deg)
- Backface-visibility: hidden for clean transition

**Input Validation**:
- Real-time feedback: Green subtle glow for correct, red pulse for incorrect
- Show correct answer after 2 failed attempts
- Success micro-animation (checkmark bounce)

**Navigation Flow**:
1. Deck selection screen → Study session → Results summary
2. Breadcrumb navigation at top: Home > [Deck Name] > Studying

### Responsive Behavior

**Mobile (base)**:
- Single column layout
- Flashcard: Full width with px-4
- Font sizes reduced by 1 scale (text-3xl instead of text-4xl)
- Stack navigation buttons vertically
- Progress bar fixed to top

**Tablet (md:)**:
- Maintain centered flashcard with comfortable margins
- Side-by-side navigation buttons

**Desktop (lg:)**:
- Flashcard max-w-2xl centered
- Additional sidebar for quick deck switching (optional enhancement)

### Accessibility
- Consistent focus indicators with 2px offset ring
- All interactive elements min 44x44px touch target
- ARIA labels for card state (front/back)
- Screen reader announcements for card changes
- Keyboard navigation throughout

### Images
**No images required** - This is a text-focused learning application. All visual interest comes from typography, spacing, and subtle animations. Icons from Heroicons for UI elements (flip icon, navigation arrows, topic icons).

### Critical Features for Polish
- Smooth page transitions between deck selection and study mode
- Progress persistence (localStorage for session continuity)
- Study streak counter in header: "🔥 5 day streak"
- Card shuffle option to prevent memorization by order
- "Mark as mastered" quick action to remove from rotation
- Study statistics dashboard: Cards studied today, weekly progress chart, accuracy rate

This design creates an immersive, distraction-free learning environment that balances Vietnamese and English content with clear visual hierarchy and satisfying micro-interactions.