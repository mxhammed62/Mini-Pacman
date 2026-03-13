An interactive Pacman game developed entirely with Vanilla JS and HTML5 Canvas. This project focuses on implementing core game logic from scratch without the use of external frameworks or libraries.

Key Features:
  - Grid based Mapping: The level design is driven by a two-dimensional adjacency matrix, allowing for easy customization and scaling of the labyrinth layout.
  - Collision Detection: Features dynamic calculation of grid indices from real-time pixel coordinates, adjusted by movement direction using the ternary operator for precision.
  - State Management: Robust implementation of a player life system (3 lives), score tracking and conditional Game Over logic.
  - Deep Copy Reset: Utilizes functional programming concepts (specifically the .map() method and the Spread Operator) to perform "deep copies" of the game state, ensuring a clean board reset after collisions.
