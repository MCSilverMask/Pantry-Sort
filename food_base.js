// Pantry Sort — Food Catalog & Vector SVGs

/* ================================================================
   1. HANDCRAFTED FOOD CATALOG (18 Narrow 32x64 Vector SVG Foods)
   ================================================================ */
const FOODS = [
  {
    id: 'sushi',
    name: 'Salmon Sushi',
    svg: `<svg class="food-svg" viewBox="0 0 32 64" fill="none" aria-label="Salmon Sushi">
      <ellipse cx="16" cy="56" rx="11" ry="3.5" fill="#E6DEC8"/>
      <rect x="6.5" y="13" width="19" height="42" rx="9" fill="#FFFDF8" stroke="#D9CEBC" stroke-width="1.6"/>
      <path d="M5.5 18C5.5 9.5 10.2 6 16 6C21.8 6 26.5 9.5 26.5 18V47C26.5 52 22.8 54.5 16 54.5C9.2 54.5 5.5 52 5.5 47V18Z" fill="#F27850" stroke="#C75432" stroke-width="1.4"/>
      <path d="M7.5 16C11 19 19 21 24.5 17.5" stroke="#FFD2BF" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M7.5 25C11 28 19 30 24.5 26.5" stroke="#FFD2BF" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M7.5 42C11 45 19 47 24.5 43.5" stroke="#FFD2BF" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="4.5" y="29" width="23" height="10" rx="2.5" fill="#28362E" stroke="#18221D" stroke-width="1.2"/>
      <rect x="6" y="31.2" width="20" height="2" rx="1" fill="#3D5246"/>
    </svg>`
  },
  {
    id: 'croissant',
    name: 'Croissant',
    svg: `<svg class="food-svg" viewBox="0 0 32 64" fill="none" aria-label="Croissant">
      <!-- Bottom croissant (tilted slightly right, crisp tapered ends & folded edges) -->
      <g transform="translate(16 42) rotate(14) translate(-16 -42)">
        <path d="M3.5 46C3 41 6.5 34.5 16 34.5C25.5 34.5 29 41 28.5 46C28 49 25 49.5 23 47C21 45 19 45 16 45C13 45 11 45 9 47C7 49.5 4 49 3.5 46Z" fill="#DF923B" stroke="#9F5818" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M9.5 36.2C10.5 39.5 10.2 43 9.2 46" stroke="#9F5818" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M22.5 36.2C21.5 39.5 21.8 43 22.8 46" stroke="#9F5818" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M13 37.5C15 36.8 17 36.8 19 37.5" stroke="#FCE2A9" stroke-width="1.8" stroke-linecap="round"/>
      </g>
      <!-- Top croissant (playfully perched & tilted opposite angle) -->
      <g transform="translate(16 23) rotate(-18) translate(-16 -23)">
        <path d="M3.5 27C3 22 6.5 15.5 16 15.5C25.5 15.5 29 22 28.5 27C28 30 25 30.5 23 28C21 26 19 26 16 26C13 26 11 26 9 28C7 30.5 4 30 3.5 27Z" fill="#ECA24B" stroke="#A65E1B" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M9.5 17.2C10.5 20.5 10.2 24 9.2 27" stroke="#A65E1B" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M22.5 17.2C21.5 20.5 21.8 24 22.8 27" stroke="#A65E1B" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M13 18.5C15 17.8 17 17.8 19 18.5" stroke="#FFF0C4" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M6.8 22.5C7.2 21 7.8 20 8.5 19.5" stroke="#FFF0C4" stroke-width="1.4" stroke-linecap="round"/>
      </g>
    </svg>`
  },
  {
    id: 'unagi',
    name: 'Eel Sushi',
    svg: `<svg class="food-svg" viewBox="0 0 32 64" fill="none" aria-label="Yellow Eel Nigiri Sushi">
      <ellipse cx="16" cy="56" rx="11" ry="3.5" fill="#E6DEC8"/>
      <rect x="7" y="13" width="18" height="42" rx="8.5" fill="#FFFDF8" stroke="#D9CEBC" stroke-width="1.6"/>
      <path d="M5.5 16.5C5.5 9 9.8 5.5 16 5.5C22.2 5.5 26.5 9 26.5 16.5V48.5C26.5 53 22.5 55.5 16 55.5C9.5 55.5 5.5 53 5.5 48.5V16.5Z" fill="#F5C443" stroke="#BD8314" stroke-width="1.5"/>
      <path d="M8.5 14C12 16 20 16 23.5 14" stroke="#B66B14" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M8.5 21.5C12 23.5 20 23.5 23.5 21.5" stroke="#B66B14" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M8.5 44C12 46 20 46 23.5 44" stroke="#B66B14" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M11 10.5C14 9.5 18 9.5 21 10.5" stroke="#FFF1A8" stroke-width="2" stroke-linecap="round"/>
      <rect x="4.5" y="28.5" width="23" height="10.5" rx="2.5" fill="#233129" stroke="#141D18" stroke-width="1.2"/>
      <rect x="6" y="30.8" width="20" height="2" rx="1" fill="#3A4F43"/>
      <circle cx="12" cy="18" r="1" fill="#FFF7D6"/>
      <circle cx="19" cy="18" r="1" fill="#FFF7D6"/>
      <circle cx="16" cy="48.5" r="1" fill="#FFF7D6"/>
    </svg>`
  },
  {
    id: 'samosa',
    name: 'Samosa',
    svg: `<svg class="food-svg" viewBox="0 0 32 64" fill="none" aria-label="Samosa">
      <!-- Top Samosa (tilted slightly left) -->
      <g transform="translate(16 17) rotate(-10) translate(-16 -17)">
        <path d="M16 7.5L26.5 24.5C27.2 25.6 26.4 27 25.1 27H6.9C5.6 27 4.8 25.6 5.5 24.5L16 7.5Z" fill="#E39D42" stroke="#9B5A18" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M10.5 22.5C13.5 18.5 18.5 18.5 21.5 22.5" stroke="#C57A27" stroke-width="1.2" stroke-linecap="round"/>
        <!-- Darker frying mark in middle -->
        <ellipse cx="16" cy="19.5" rx="3.8" ry="2.2" fill="#B5671F" opacity="0.72"/>
        <circle cx="15" cy="19" r="1.2" fill="#8C4812" opacity="0.65"/>
        <circle cx="18.2" cy="20.5" r="0.9" fill="#8C4812" opacity="0.55"/>
      </g>
      <!-- Middle Samosa (tilted right) -->
      <g transform="translate(16 34) rotate(12) translate(-16 -34)">
        <path d="M16 24.5L26.5 41.5C27.2 42.6 26.4 44 25.1 44H6.9C5.6 44 4.8 42.6 5.5 41.5L16 24.5Z" fill="#EAA54A" stroke="#9B5A18" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M10 39.5C13.5 35.5 18.5 35.5 22 39.5" stroke="#C57A27" stroke-width="1.2" stroke-linecap="round"/>
        <!-- Darker frying mark in middle -->
        <ellipse cx="16" cy="36.2" rx="4" ry="2.3" fill="#B5671F" opacity="0.75"/>
        <circle cx="16.5" cy="36" r="1.3" fill="#8C4812" opacity="0.68"/>
        <circle cx="13.5" cy="37.2" r="0.9" fill="#8C4812" opacity="0.55"/>
      </g>
      <!-- Bottom Samosa (playfully angled left) -->
      <g transform="translate(16 49) rotate(-8) translate(-16 -49)">
        <path d="M16 39.5L26.5 56.5C27.2 57.6 26.4 59 25.1 59H6.9C5.6 59 4.8 57.6 5.5 56.5L16 39.5Z" fill="#DF953A" stroke="#965415" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M10 54.5C13.5 50.5 18.5 50.5 22 54.5" stroke="#BA7020" stroke-width="1.2" stroke-linecap="round"/>
        <!-- Darker frying mark in middle -->
        <ellipse cx="16" cy="51.2" rx="4" ry="2.3" fill="#AA5E1A" opacity="0.75"/>
        <circle cx="15.4" cy="51" r="1.3" fill="#844310" opacity="0.68"/>
        <circle cx="18.2" cy="52" r="0.9" fill="#844310" opacity="0.55"/>
      </g>
    </svg>`
  },
  {
    id: 'ramen',
    name: 'Ramen',
    svg: `<svg class="food-svg" viewBox="0 0 32 64" fill="none" aria-label="Ramen">
      <line x1="7" y1="8" x2="26" y2="12" stroke="#7A4C2A" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="7" y1="13" x2="26" y2="16" stroke="#9B633A" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M11 13V33M15 14V34M19 14.5V33" stroke="#F4C76E" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M11 18C13 20 17 18 19 20" stroke="#E09F3E" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M11 25C13 27 17 25 19 27" stroke="#E09F3E" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M4.5 34H27.5C27 46 22.8 54 16 54C9.2 54 5 46 4.5 34Z" fill="#C94F3D" stroke="#923123" stroke-width="1.7"/>
      <rect x="10.5" y="53" width="11" height="3.5" rx="1.7" fill="#923123"/>
      <ellipse cx="16" cy="34" rx="11.5" ry="4" fill="#F4C76E" stroke="#923123" stroke-width="1.5"/>
      <circle cx="11.5" cy="32.5" r="3.4" fill="#FFFDF8" stroke="#E0D5C3" stroke-width="1.1"/>
      <circle cx="11.5" cy="32.5" r="1.6" fill="#F29E38"/>
      <circle cx="21" cy="32.5" r="3" fill="#FFFDF8" stroke="#E0D5C3" stroke-width="1.1"/>
      <path d="M19.8 32.5C20.2 31.4 22.2 31.6 22 32.8" stroke="#E86A82" stroke-width="1.3" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'boba',
    name: 'Boba Tea',
    svg: `<svg class="food-svg" viewBox="0 0 32 64" fill="none" aria-label="Boba Tea">
      <rect x="16.5" y="5" width="4.4" height="19" rx="1.6" transform="rotate(7 16.5 5)" fill="#E47A58"/>
      <path d="M6.5 21H25.5L23.2 54.5C23 56.5 21.4 58 19.4 58H12.6C10.6 58 9 56.5 8.8 54.5L6.5 21Z" fill="#9BC995" stroke="#538550" stroke-width="1.7"/>
      <path d="M7.5 31H24.5L23.2 54.5C23 56.5 21.4 58 19.4 58H12.6C10.6 58 9 56.5 8.8 54.5L7.5 31Z" fill="#7FB57A"/>
      <rect x="4.5" y="18" width="23" height="4.8" rx="2.4" fill="#FFFDF8" stroke="#538550" stroke-width="1.6"/>
      <circle cx="12" cy="53" r="2.1" fill="#3A281F"/>
      <circle cx="16.5" cy="54" r="2.1" fill="#3A281F"/>
      <circle cx="20.5" cy="52.5" r="2.1" fill="#3A281F"/>
      <circle cx="14" cy="48.5" r="1.9" fill="#3A281F"/>
      <circle cx="18.5" cy="48" r="1.9" fill="#3A281F"/>
      <path d="M10.5 27L11.5 41" stroke="#D7EED3" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'pizza',
    name: 'Pizza',
    svg: `<svg class="food-svg" viewBox="0 0 32 64" fill="none" aria-label="Pizza">
      <!-- Long gooey melted cheese strands dripping/pulling downward -->
      <path d="M9.5 34.5C9.5 41 11.2 44.5 11.2 49.5C11.2 51.8 9.2 52.2 8.8 50.2C8.4 47.5 7.5 44 7 37.5Z" fill="#FCE068" stroke="#C88B20" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="M16.2 38C16.2 46 18 50.5 17.6 55.2C17.4 57.5 14.8 57.6 14.6 55.2C14.4 50.8 13.6 46 13.6 39Z" fill="#F8CA48" stroke="#C88B20" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="M22.2 34C22.2 39.5 23.8 42.5 23.6 46.2C23.5 48.1 21.4 48.2 21.2 46.2C21 43 20.2 39.5 20.2 35Z" fill="#FCE068" stroke="#C88B20" stroke-width="1.1" stroke-linejoin="round"/>
      <circle cx="16.2" cy="59.2" r="1.4" fill="#F8CA48" stroke="#C88B20" stroke-width="0.9"/>
      <!-- Angled un-stretched pizza slice being lifted -->
      <g transform="translate(16 24) rotate(-24) translate(-16 -24)">
        <!-- Golden crust -->
        <path d="M4.5 14C11.5 10.5 20.5 10.5 27.5 14C28.2 11.5 26.8 8.8 24 8C19 6.5 13 6.5 8 8C5.2 8.8 3.8 11.5 4.5 14Z" fill="#D98B3D" stroke="#A6611E" stroke-width="1.5"/>
        <!-- Cheesy triangular slice (natural proportions) -->
        <path d="M5.2 14C12 11 20 11 26.8 14L16 39L5.2 14Z" fill="#F7C752" stroke="#C58820" stroke-width="1.5" stroke-linejoin="round"/>
        <!-- Pepperoni & basil -->
        <circle cx="12.5" cy="19.5" r="2.6" fill="#D6493E"/>
        <circle cx="20" cy="21" r="2.5" fill="#D6493E"/>
        <circle cx="16" cy="28.5" r="2.4" fill="#D6493E"/>
        <ellipse cx="16.8" cy="16" rx="1.8" ry="1.1" transform="rotate(-18 16.8 16)" fill="#4D9B56"/>
        <ellipse cx="13" cy="25.5" rx="1.7" ry="1" transform="rotate(24 13 25.5)" fill="#4D9B56"/>
      </g>
    </svg>`
  },
  {
    id: 'taco',
    name: 'Taco',
    svg: `<svg class="food-svg" viewBox="0 0 32 64" fill="none" aria-label="Tacos">
      <!-- Bottom Taco -->
      <g transform="translate(0, 35)">
        <path d="M6.5 14C7 8.5 11 6 16 6C21 6 25 8.5 25.5 14" fill="#68AE5A" stroke="#427B37" stroke-width="1.4"/>
        <circle cx="11.5" cy="9.5" r="2" fill="#E35147"/>
        <circle cx="16.5" cy="8.5" r="2" fill="#F8D254"/>
        <circle cx="21" cy="10" r="1.9" fill="#E35147"/>
        <path d="M4.5 19.5C4.5 12.5 9.5 9.5 16 9.5C22.5 9.5 27.5 12.5 27.5 19.5C27.5 21 26.5 21.8 25 21.8H7C5.5 21.8 4.5 21 4.5 19.5Z" fill="#EEB64E" stroke="#BA7F1B" stroke-width="1.5"/>
        <circle cx="11" cy="16.5" r="1" fill="#BA7F1B"/>
        <circle cx="16.5" cy="14.5" r="1" fill="#BA7F1B"/>
        <circle cx="21.5" cy="17.5" r="1" fill="#BA7F1B"/>
      </g>
      <!-- Middle Taco -->
      <g transform="translate(0, 19)">
        <path d="M6.5 14C7 8.5 11 6 16 6C21 6 25 8.5 25.5 14" fill="#68AE5A" stroke="#427B37" stroke-width="1.4"/>
        <circle cx="11" cy="9.8" r="2" fill="#F8D254"/>
        <circle cx="16" cy="8.4" r="2" fill="#E35147"/>
        <circle cx="21.2" cy="9.8" r="1.9" fill="#E35147"/>
        <path d="M4.5 19.5C4.5 12.5 9.5 9.5 16 9.5C22.5 9.5 27.5 12.5 27.5 19.5C27.5 21 26.5 21.8 25 21.8H7C5.5 21.8 4.5 21 4.5 19.5Z" fill="#F3BE59" stroke="#BA7F1B" stroke-width="1.5"/>
        <circle cx="10.5" cy="17" r="1" fill="#BA7F1B"/>
        <circle cx="16" cy="14.8" r="1" fill="#BA7F1B"/>
        <circle cx="22" cy="17" r="1" fill="#BA7F1B"/>
      </g>
      <!-- Top Taco -->
      <g transform="translate(0, 3)">
        <path d="M6.5 14C7 8.5 11 6 16 6C21 6 25 8.5 25.5 14" fill="#6CB55E" stroke="#427B37" stroke-width="1.4"/>
        <circle cx="11.5" cy="9.5" r="2" fill="#E35147"/>
        <circle cx="16.5" cy="8.4" r="2" fill="#E35147"/>
        <circle cx="21.2" cy="9.8" r="1.9" fill="#F8D254"/>
        <path d="M4.5 19.5C4.5 12.5 9.5 9.5 16 9.5C22.5 9.5 27.5 12.5 27.5 19.5C27.5 21 26.5 21.8 25 21.8H7C5.5 21.8 4.5 21 4.5 19.5Z" fill="#F6C564" stroke="#BA7F1B" stroke-width="1.5"/>
        <circle cx="11.5" cy="16.5" r="1" fill="#BA7F1B"/>
        <circle cx="17" cy="14.5" r="1" fill="#BA7F1B"/>
        <circle cx="21.5" cy="17.2" r="1" fill="#BA7F1B"/>
      </g>
    </svg>`
  },
  {
    id: 'avocado',
    name: 'Avocado',
    svg: `<svg class="food-svg" viewBox="0 0 32 64" fill="none" aria-label="Avocado">
      <path d="M16 6C22.2 6 26.8 20 27.5 36.5C28 49.5 22.8 58 16 58C9.2 58 4 49.5 4.5 36.5C5.2 20 9.8 6 16 6Z" fill="#3B6E3A" stroke="#244823" stroke-width="1.8"/>
      <path d="M16 10.5C20.8 10.5 24.4 22.5 24.8 36.5C25.2 46.8 21.2 54 16 54C10.8 54 6.8 46.8 7.2 36.5C7.6 22.5 11.2 10.5 16 10.5Z" fill="#BCE072"/>
      <ellipse cx="16" cy="40" rx="6" ry="8.2" fill="#8B5A33" stroke="#613B1E" stroke-width="1.6"/>
      <ellipse cx="13.8" cy="37.2" rx="1.7" ry="2.6" transform="rotate(-15 13.8 37.2)" fill="#B8845A"/>
    </svg>`
  },
  {
    id: 'onigiri',
    name: 'Onigiri',
    svg: `<svg class="food-svg" viewBox="0 0 32 64" fill="none" aria-label="Onigiri">
      <!-- Bottom Onigiri -->
      <g transform="translate(0, 39)">
        <path d="M13.6 3.5C14.7 1.6 17.3 1.6 18.4 3.5L25.8 15.2C26.9 17 25.6 19.3 23.5 19.3H8.5C6.4 19.3 5.1 17 6.2 15.2L13.6 3.5Z" fill="#FFFDF8" stroke="#CFC2AC" stroke-width="1.5"/>
        <path d="M11.6 12.2H20.4V19.3H11.6V12.2Z" fill="#2A3A31" stroke="#18221D" stroke-width="1.2" stroke-linejoin="round"/>
        <circle cx="14.4" cy="8.2" r="0.85" fill="#6F5B48"/>
        <circle cx="17.8" cy="7.8" r="0.85" fill="#6F5B48"/>
        <circle cx="16" cy="10.4" r="0.85" fill="#6F5B48"/>
      </g>
      <!-- Middle Onigiri -->
      <g transform="translate(0, 21.5)">
        <path d="M13.6 3.5C14.7 1.6 17.3 1.6 18.4 3.5L25.8 15.2C26.9 17 25.6 19.3 23.5 19.3H8.5C6.4 19.3 5.1 17 6.2 15.2L13.6 3.5Z" fill="#FFFDF8" stroke="#CFC2AC" stroke-width="1.5"/>
        <path d="M11.6 12.2H20.4V19.3H11.6V12.2Z" fill="#2A3A31" stroke="#18221D" stroke-width="1.2" stroke-linejoin="round"/>
        <circle cx="14.2" cy="8.4" r="0.85" fill="#6F5B48"/>
        <circle cx="17.8" cy="8" r="0.85" fill="#6F5B48"/>
        <circle cx="16" cy="10.4" r="0.85" fill="#6F5B48"/>
      </g>
      <!-- Top Onigiri -->
      <g transform="translate(0, 4)">
        <path d="M13.6 3.5C14.7 1.6 17.3 1.6 18.4 3.5L25.8 15.2C26.9 17 25.6 19.3 23.5 19.3H8.5C6.4 19.3 5.1 17 6.2 15.2L13.6 3.5Z" fill="#FFFDF8" stroke="#CFC2AC" stroke-width="1.5"/>
        <path d="M11.6 12.2H20.4V19.3H11.6V12.2Z" fill="#2A3A31" stroke="#18221D" stroke-width="1.2" stroke-linejoin="round"/>
        <circle cx="14.5" cy="8.2" r="0.85" fill="#6F5B48"/>
        <circle cx="17.7" cy="7.8" r="0.85" fill="#6F5B48"/>
        <circle cx="16" cy="10.4" r="0.85" fill="#6F5B48"/>
      </g>
    </svg>`
  },
  {
    id: 'pancake',
    name: 'Pancakes',
    svg: `<svg class="food-svg" viewBox="0 0 32 64" fill="none" aria-label="Pancakes">
      <ellipse cx="16" cy="54" rx="13" ry="4" fill="#EAE2D3" stroke="#CBC0AE" stroke-width="1.5"/>
      <rect x="4.5" y="43" width="23" height="9" rx="4.5" fill="#DC9742" stroke="#B06D20" stroke-width="1.5"/>
      <rect x="5" y="34" width="22" height="9" rx="4.5" fill="#E6A550" stroke="#B06D20" stroke-width="1.5"/>
      <rect x="5.5" y="25" width="21" height="9" rx="4.5" fill="#EEB460" stroke="#B06D20" stroke-width="1.5"/>
      <rect x="6" y="16" width="20" height="9" rx="4.5" fill="#F4C272" stroke="#B06D20" stroke-width="1.5"/>
      <path d="M9 17.5C12 16 20 16 23 17.5C24.2 20 23.2 24.5 21.2 24.5C19.5 24.5 19.5 21 17.5 22C15.8 23 16.5 30 14 30C12 30 12.2 23 10 23C8.5 23 7.8 19.5 9 17.5Z" fill="#A45218"/>
      <rect x="11.5" y="10.5" width="9" height="6" rx="1.8" fill="#FFF199" stroke="#D4B232" stroke-width="1.3"/>
    </svg>`
  },
  {
    id: 'falafel',
    name: 'Falafel',
    svg: `<svg class="food-svg" viewBox="0 0 32 64" fill="none" aria-label="Falafel">
      <ellipse cx="16" cy="56" rx="10" ry="3" fill="#E3D7C3"/>
      <!-- Back golden falafel peeking above -->
      <circle cx="16" cy="21" r="10.5" fill="#B56C2C" stroke="#7A4216" stroke-width="1.6"/>
      <circle cx="12.5" cy="17.5" r="1" fill="#F7DFAC"/>
      <circle cx="19" cy="16" r="1" fill="#F7DFAC"/>
      <circle cx="16" cy="21" r="0.9" fill="#7A4216"/>
      <!-- Front crispy falafel with a bite taken out on the right showing herb-green inside -->
      <path d="M16 29C9.4 29 4.5 34.4 4.5 41.5C4.5 48.6 9.4 54 16 54C21.2 54 25.2 50.8 26.6 46.2C24.2 46 22.8 44.3 23.2 42.3C21.2 41.7 20.8 39.2 22.6 38C21.8 35.8 23.2 33.8 25.4 34C23.5 30.8 20.1 29 16 29Z" fill="#C47733" stroke="#7D4316" stroke-width="1.7" stroke-linejoin="round"/>
      <!-- Exposed herb-green chickpea interior inside the bite -->
      <path d="M25.4 34C23.2 33.8 21.8 35.8 22.6 38C20.8 39.2 21.2 41.7 23.2 42.3C22.8 44.3 24.2 46 26.6 46.2C27.5 44.7 28 43.1 28 41.5C28 38.4 27 35.8 25.4 34Z" fill="#72B357" stroke="#497D35" stroke-width="1.2" stroke-linejoin="round"/>
      <circle cx="24.8" cy="38.2" r="1" fill="#3F6E2C"/>
      <circle cx="25.6" cy="42.4" r="1.1" fill="#A6DA7D"/>
      <circle cx="24" cy="40.5" r="0.8" fill="#A6DA7D"/>
      <!-- Crispy sesame & fried texture specks -->
      <ellipse cx="11" cy="36.5" rx="1.2" ry="0.8" transform="rotate(-25 11 36.5)" fill="#F9E3B4"/>
      <ellipse cx="16.5" cy="35" rx="1.2" ry="0.8" transform="rotate(15 16.5 35)" fill="#F9E3B4"/>
      <ellipse cx="12" cy="45.5" rx="1.2" ry="0.8" transform="rotate(20 12 45.5)" fill="#F9E3B4"/>
      <ellipse cx="17.5" cy="47.5" rx="1.1" ry="0.7" fill="#F9E3B4"/>
      <circle cx="9" cy="41.5" r="1" fill="#8C4E1B"/>
      <circle cx="15.5" cy="41.5" r="1.1" fill="#8C4E1B"/>
    </svg>`
  },
  {
    id: 'burger',
    name: 'Burger',
    svg: `<svg class="food-svg" viewBox="0 0 32 64" fill="none" aria-label="Double Cheeseburger">
      <!-- Natural un-stretched double cheeseburger centered nicely -->
      <!-- Top sesame bun -->
      <path d="M5 24C5 17 9.5 14 16 14C22.5 14 27 17 27 24H5Z" fill="#EBA64E" stroke="#AA691D" stroke-width="1.5"/>
      <ellipse cx="11.5" cy="18.2" rx="1.2" ry="0.7" transform="rotate(-15 11.5 18.2)" fill="#FFF5D6"/>
      <ellipse cx="16.2" cy="17" rx="1.2" ry="0.7" fill="#FFF5D6"/>
      <ellipse cx="20.8" cy="18.5" rx="1.2" ry="0.7" transform="rotate(15 20.8 18.5)" fill="#FFF5D6"/>
      <!-- Crisp lettuce wave -->
      <path d="M4.2 25.5C6.8 23.2 9.4 27 12.4 25C15.4 23 18 27 21 25C23.8 23.2 25.6 26.4 27.8 25V27.6H4.2V25.5Z" fill="#5CA852"/>
      <!-- Top juicy patty -->
      <rect x="4.5" y="27.2" width="23" height="6" rx="3" fill="#6E3E26" stroke="#472413" stroke-width="1.4"/>
      <!-- Bottom juicy patty -->
      <rect x="4.5" y="36.2" width="23" height="6.2" rx="3" fill="#643620" stroke="#422111" stroke-width="1.4"/>
      <!-- Melted cheese slice between patties with a gooey lip dripping down over the bottom patty -->
      <path d="M4.5 33H27.5V36.4H22.2L19.4 40.6C18.9 41.3 17.8 41.3 17.4 40.5L15.4 36.6H11.6L9.6 39.2C9.2 39.8 8.3 39.7 8 39.1L6.7 36.4H4.5V33Z" fill="#F8CA44" stroke="#C59114" stroke-width="1.1" stroke-linejoin="round"/>
      <!-- Bottom bun -->
      <path d="M5 42.5H27V45.5C27 48.2 24.8 50 22 50H10C7.2 50 5 48.2 5 45.5V42.5Z" fill="#E39D46" stroke="#AA691D" stroke-width="1.5"/>
    </svg>`
  },
  {
    id: 'corndog',
    name: 'Corndog',
    svg: `<svg class="food-svg" viewBox="0 0 32 64" fill="none" aria-label="Korean Corndog">
      <!-- Wooden skewer stick -->
      <rect x="14.4" y="44" width="3.2" height="15.5" rx="1.6" fill="#DFC092" stroke="#A6824F" stroke-width="1.2"/>
      <!-- Crispy golden Korean corndog body -->
      <rect x="7" y="6.5" width="18" height="39.5" rx="9" fill="#E09438" stroke="#A65E18" stroke-width="1.8"/>
      <!-- Crispy potato / panko crust cubes -->
      <rect x="9" y="11" width="4" height="3.8" rx="1" fill="#F2B85E" stroke="#B77122" stroke-width="0.8"/>
      <rect x="18.5" y="14" width="4" height="3.8" rx="1" fill="#F2B85E" stroke="#B77122" stroke-width="0.8"/>
      <rect x="9.2" y="29" width="4" height="3.8" rx="1" fill="#F2B85E" stroke="#B77122" stroke-width="0.8"/>
      <rect x="18.8" y="34" width="3.8" height="3.8" rx="1" fill="#F2B85E" stroke="#B77122" stroke-width="0.8"/>
      <rect x="12.5" y="39" width="4" height="3.5" rx="1" fill="#F2B85E" stroke="#B77122" stroke-width="0.8"/>
      <!-- Zig-zag ketchup drizzle -->
      <path d="M9.5 14L22.5 18.5L9.5 23.5L22.5 28.5L9.5 33.5L22 38" stroke="#D93B34" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Zig-zag honey mustard drizzle -->
      <path d="M22.5 15.5L9.5 20.5L22.5 25.5L9.5 30.5L22 35.5" stroke="#F8D24A" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Sugar crystal glints -->
      <circle cx="14" cy="10" r="0.9" fill="#FFFDF8"/>
      <circle cx="20" cy="21" r="0.9" fill="#FFFDF8"/>
      <circle cx="13" cy="36" r="0.9" fill="#FFFDF8"/>
    </svg>`
  },
  {
    id: 'cheese',
    name: 'Cheese',
    svg: `<svg class="food-svg" viewBox="0 0 32 64" fill="none" aria-label="Swiss Cheese">
      <!-- Wedge 1 (Top: pointing left, stacked inverted) -->
      <path d="M5 18L24 8C26.2 10 27 12.8 27 15.8V23H5V18Z" fill="#FCE068" stroke="#C18C1B" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M5 18H27V24H5V18Z" fill="#F4BC35" stroke="#C18C1B" stroke-width="1.5" stroke-linejoin="round"/>
      <circle cx="12.5" cy="21" r="1.8" fill="#CF8F14"/>
      <circle cx="21" cy="20.8" r="1.4" fill="#CF8F14"/>
      <ellipse cx="18.5" cy="14" rx="2.1" ry="1.1" fill="#DA9B1B"/>
      <!-- Wedge 2 (Middle: inverted pointing right) -->
      <path d="M27 34L8 24.5C5.8 26.5 5 29.2 5 32.2V39H27V34Z" fill="#FAD555" stroke="#C18C1B" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M5 34H27V40.5H5V34Z" fill="#F1B62E" stroke="#C18C1B" stroke-width="1.5" stroke-linejoin="round"/>
      <circle cx="19.5" cy="37.2" r="2" fill="#C98912"/>
      <circle cx="10.5" cy="37.4" r="1.5" fill="#C98912"/>
      <ellipse cx="13.5" cy="30" rx="2" ry="1.1" fill="#D49519"/>
      <!-- Wedge 3 (Bottom: pointing left again) -->
      <path d="M5 50L24 40.5C26.2 42.5 27 45.2 27 48.2V55H5V50Z" fill="#F8CC4B" stroke="#C18C1B" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M5 50H27V56.5H5V50Z" fill="#EDAF24" stroke="#C18C1B" stroke-width="1.5" stroke-linejoin="round"/>
      <circle cx="12" cy="53.2" r="2" fill="#C48310"/>
      <circle cx="21.2" cy="53.5" r="1.6" fill="#C48310"/>
      <ellipse cx="18.8" cy="46.2" rx="2.1" ry="1.1" fill="#D49519"/>
    </svg>`
  },
  {
    id: 'dumpling',
    name: 'Gyoza',
    svg: `<svg class="food-svg" viewBox="0 0 32 64" fill="none" aria-label="Dumpling">
      <path d="M22 10C11.5 10 6 19.5 6 32C6 44.5 11.5 54 22 54C26 54 27.5 47.5 27.5 32C27.5 16.5 26 10 22 10Z" fill="#FCECD2" stroke="#C6A170" stroke-width="1.8"/>
      <path d="M22.5 14C26 17.5 26 46.5 22.5 50C26.8 47.5 26.8 16.5 22.5 14Z" fill="#D89144"/>
      <path d="M9.5 19C12.5 21 15 21.5 17.5 20.5" stroke="#C6A170" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M7.5 27C11 28 14 28 17 27" stroke="#C6A170" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M7.5 37C11 36 14 36 17 37" stroke="#C6A170" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M9.5 45C12.5 43 15 42.5 17.5 43.5" stroke="#C6A170" stroke-width="1.7" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'icecream',
    name: 'Gelato',
    svg: `<svg class="food-svg" viewBox="0 0 32 64" fill="none" aria-label="Ice Cream">
      <path d="M7.5 31H24.5L16 58L7.5 31Z" fill="#DF9C52" stroke="#A66926" stroke-width="1.7" stroke-linejoin="round"/>
      <line x1="10.5" y1="36" x2="19.5" y2="47" stroke="#A66926" stroke-width="1.3"/>
      <line x1="21.5" y1="36" x2="12.5" y2="47" stroke="#A66926" stroke-width="1.3"/>
      <circle cx="16" cy="24" r="9.5" fill="#7ED3C8" stroke="#47998F" stroke-width="1.7"/>
      <circle cx="16" cy="14" r="7.2" fill="#9AE3D9" stroke="#47998F" stroke-width="1.6"/>
      <circle cx="8.8" cy="29" r="3.6" fill="#7ED3C8" stroke="#47998F" stroke-width="1.5"/>
      <circle cx="23.2" cy="29" r="3.6" fill="#7ED3C8" stroke="#47998F" stroke-width="1.5"/>
      <circle cx="16" cy="29.5" r="4" fill="#7ED3C8"/>
      <path d="M12 10.5C13.5 9 16 8.8 18.5 9.5" stroke="#DFFAF6" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="18.5" cy="14" r="1.2" fill="#5A3925"/>
      <circle cx="13.5" cy="22" r="1.2" fill="#5A3925"/>
      <circle cx="19" cy="26" r="1.2" fill="#5A3925"/>
    </svg>`
  },
  {
    id: 'pretzel',
    name: 'Pretzel',
    svg: `<svg class="food-svg" viewBox="0 0 32 64" fill="none" aria-label="Pretzel">
      <path d="M16 34C10 25 5 18 11 13C17 8 24 14 24 22C24 31 12 36 8 44C5 50 11 55 16 55C21 55 27 50 24 44C20 36 8 31 8 22C8 14 15 8 21 13C27 18 22 25 16 34Z" stroke="#9F5822" stroke-width="6.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M16 34C10 25 5 18 11 13C17 8 24 14 24 22C24 31 12 36 8 44C5 50 11 55 16 55C21 55 27 50 24 44C20 36 8 31 8 22C8 14 15 8 21 13C27 18 22 25 16 34Z" stroke="#CC7B38" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="9.5" y="13" width="2.2" height="2.2" rx="0.6" fill="#FFFDF8"/>
      <rect x="20.5" y="14" width="2.2" height="2.2" rx="0.6" fill="#FFFDF8"/>
      <rect x="15" y="32" width="2.2" height="2.2" rx="0.6" fill="#FFFDF8"/>
      <rect x="8.5" y="45" width="2.2" height="2.2" rx="0.6" fill="#FFFDF8"/>
      <rect x="21" y="45" width="2.2" height="2.2" rx="0.6" fill="#FFFDF8"/>
    </svg>`
  }
];

const FOOD_MAP = Object.fromEntries(FOODS.map(f => [f.id, f]));
const ALL_FOOD_IDS = FOODS.map(f => f.id);
