# IPL 2022 Points Table - Premium Edition

A stunning, modern web application displaying the IPL (Indian Premier League) 2022 season points table with real-time data fetching, points-based sorting, and premium UI design.

## 🏏 Features

### Core Functionality
- ✅ **API Data Fetching**: Fetches real IPL 2022 data from `https://my-json-server.typicode.com/FreSauce/json-ipl/data`
- ✅ **Points-Based Sorting**: Teams sorted by points in descending order (highest points first)
- ✅ **Secondary NRR Sorting**: When points are equal, sorted by NRR in descending order
- ✅ **Responsive Design**: Works flawlessly on all devices and screen sizes
- ✅ **Real-time Updates**: Live data fetching with loading states and error handling

### Premium Visual Features
- 🎨 **Animated Background**: Beautiful gradient background with floating cricket elements
- 🏆 **Position-Based Styling**: Gold, silver, bronze styling for top 3 teams
- 🎯 **Team Branding**: Custom colors, logos, and emojis for each IPL team
- 📊 **Interactive Table**: Hover effects, smooth transitions, and modern card design
- 🔥 **Glass Morphism**: Modern glass effect with backdrop blur
- ⚡ **Smooth Animations**: Loading spinners, floating elements, and hover transitions

### User Experience Enhancements
- 🏅 **Smart Badges**: Champion, Runner-up, Qualified, and Eliminated status indicators
- 📱 **Mobile Optimized**: Responsive design that adapts to mobile screens
- 🎪 **Loading Experience**: Engaging loading screen with cricket ball animation
- 🚨 **Error Handling**: Beautiful error screens with retry functionality
- 📈 **Statistics Cards**: Season highlights with champion, points, NRR, and match data
- 🎨 **Color-coded Data**: Green for wins/positive NRR, red for losses/negative NRR

## 🛠️ Technical Stack

- **React 19.2.0** - Latest React with modern hooks
- **Vite 7.2.4** - Lightning-fast build tool and dev server
- **Bootstrap 5** - Responsive framework with custom overrides
- **Bootstrap Icons** - Professional icon library
- **CSS3 Animations** - Custom keyframe animations and transitions
- **Modern CSS** - Flexbox, Grid, backdrop-filter, and CSS variables
- **Fetch API** - Native HTTP requests with error handling

## 🎯 Sorting Logic

The application implements a sophisticated sorting algorithm:

1. **Primary Sort**: By Points (Descending)
   - Teams with higher points appear first
   - This reflects the actual IPL standings logic

2. **Secondary Sort**: By Net Run Rate (Descending)
   - When teams have equal points, NRR determines position
   - Higher NRR indicates better performance

```javascript
const sortedTeams = data.sort((a, b) => {
  if (parseInt(b.Points) !== parseInt(a.Points)) {
    return parseInt(b.Points) - parseInt(a.Points)
  }
  return parseFloat(b.NRR) - parseFloat(a.NRR)
})
```

## 🎨 Design Features

### Color Scheme
- **Primary Gradient**: Purple to blue gradient background
- **Team Colors**: Authentic IPL team colors for logos
- **Status Colors**: Gold (Champion), Silver (Runner-up), Green (Qualified), Gray (Eliminated)

### Typography
- **Headers**: Bold, gradient text with text shadows
- **Data**: Clean, readable fonts with proper hierarchy
- **Icons**: Bootstrap Icons with custom styling

### Animations
- **Loading**: Bouncing cricket ball with spinning loader
- **Background**: Floating cricket elements
- **Interactions**: Smooth hover effects and transitions
- **Cards**: Lift effect on hover with enhanced shadows

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation & Setup

1. **Navigate to project directory**:
   ```bash
   cd Assignmnet7/ipl-points-table
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:5173/`

### Build Commands

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📁 Project Structure

```
src/
├── App.jsx          # Main component with enhanced UI and sorting logic
├── App.css          # Premium styles with animations and effects
├── main.jsx         # React entry point with Bootstrap integration
└── index.css        # Global styles and utility classes
```

## 🏆 IPL 2022 Final Standings

Based on the points-based sorting, the final standings show:

1. **Gujarat Titans** - Champions (First-time winners)
2. **Rajasthan Royals** - Runner-up
3. **Lucknow Super Giants** - Playoff qualifier
4. **Royal Challengers Bangalore** - Playoff qualifier

## 🎯 Key Improvements Made

### 1. Sorting Algorithm
- Changed from NRR ascending to Points descending
- Added secondary sorting by NRR for tied points
- Reflects real IPL ranking system

### 2. Premium UI Design
- Modern glass morphism effects
- Animated gradient backgrounds
- Custom team branding with colors and emojis
- Position-based styling (gold, silver, bronze)

### 3. Enhanced User Experience
- Engaging loading animations
- Beautiful error handling
- Responsive mobile design
- Interactive hover effects

### 4. Professional Styling
- Custom CSS animations and transitions
- Bootstrap integration with custom overrides
- Modern typography and spacing
- Consistent color scheme throughout

## 📱 Responsive Breakpoints

- **Desktop**: Full feature set with animations
- **Tablet**: Optimized layout with maintained functionality
- **Mobile**: Compact design with essential information
- **Small Mobile**: Minimal layout focusing on key data

## 🔧 Customization Options

### Team Colors
Modify team colors in the `getTeamInfo` function:
```javascript
const teamData = {
  'Team Name': { code: 'CODE', color: '#hexcolor', logo: '🏏' }
}
```

### Animation Speed
Adjust animation durations in CSS:
```css
.cricket-ball-bg {
  animation: float 6s ease-in-out infinite; /* Change 6s */
}
```

### Color Scheme
Update gradient backgrounds in CSS variables or direct styles.

## 🌟 Browser Support

- **Chrome**: Full support with all animations
- **Firefox**: Full support with backdrop-filter polyfill
- **Safari**: Full support on iOS 9+ and macOS
- **Edge**: Full support on Windows 10+

## 📄 License

This project is created for educational purposes as part of Assignment 7.

---

**Live Demo**: The application is running on `http://localhost:5173/` with hot module replacement enabled for development.