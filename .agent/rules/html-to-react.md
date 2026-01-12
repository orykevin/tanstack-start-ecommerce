---
trigger: always_on
---

When the user given an html code and asked you to convert it to TSX React Component please make sure this things : 

- MAKE SURE tailwind classname is extracted correctly
- MAKE SURE if the html is having some repetitive code, make sure just change it to list that can be mapped in react
- MAKE SURE to split ui focus section just pure element do not any functionality and hooks, and seperate to group if there is will be functionality component, and give a basic state and hook for basic functionality
- SEPERATE Component files in component directory