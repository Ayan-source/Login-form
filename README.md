# Login Form

A modern, responsive login/signup form with a clean UI design.
![Preview.png](./images/preview.png)
## Features

- **Toggle between Sign In & Sign Up** - Seamlessly switch between login and registration forms
- **Password Visibility Toggle** - Show/hide password with eye icon
- **Remember Me** - Checkbox option for persistent login
- **Forgot Password** - Link for password recovery
- **Social Login Options** - Google, Facebook, and Twitter integration buttons
- **Responsive Design** - Works on all screen sizes
- **Smooth Animations** - Fade-in effects and transitions

## Technologies Used

- HTML5
- CSS3 (Flexbox, Gradients, Animations)
- JavaScript (Vanilla)
- [Font Awesome 6.5.1](https://fontawesome.com/) - Icons
- [Google Fonts - Poppins](https://fonts.google.com/specimen/Poppins) - Typography

## Project Structure

```
loginform/
├── index.html      # Main HTML file
├── style.css       # Styles and animations
├── login.js        # Form toggle & password visibility logic
├── images/         # Image assets
└── README.md       # Documentation
```

## How to Use

1. Clone or download the project
2. Open `index.html` in your browser
3. Click "Sign Up" to switch to registration mode
4. Click the eye icon to toggle password visibility

## Preview

The form features:

- Purple gradient background
- Centered card with rounded corners
- User avatar icon
- Input fields with icons
- Gradient submit button
- Social login buttons

## JavaScript Functionality

### Sign In/Sign Up Toggle

Clicking "Sign Up" or "Sign In" link toggles between the two form modes, updating:

- Title text
- Subtitle text
- Button text
- Name field visibility

### Password Toggle

Clicking the eye icon toggles:

- Input type between `password` and `text`
- Icon between `fa-eye` and `fa-eye-slash`

## License

This project is open source and available for personal and educational use.
