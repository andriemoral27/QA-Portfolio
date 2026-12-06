# Swag Labs — Automated Test Suite

Automated end-to-end UI test suite for the **Swag Labs** (`Sauce Demo`) e-commerce web application, built with **TypeScript** using the **Page Object Model (POM)** design pattern.

## Overview

This project automates key user journeys across the Swag Labs storefront to verify core functionality, navigation, and shopping cart workflows. By separating page selectors and actions (`*.page.ts`) from test assertions and scenarios (`*.spec.ts`), the suite stays modular, readable, and easy to maintain.

## Covered Test Scenarios

* **Authentication (`login.spec.ts`):** Verifies user login flows and access behavior.
* **Product Sorting (`sort.spec.ts`):** Validates product ordering and sorting functionality on the inventory view.
* **Shopping Cart (`addcart.spec.ts`):** Tests adding items to the cart and cart state updates.
* **Checkout Flow (`checkout.spec.ts`):** Automates checkout steps and order flow verification[cite: 1].
* **Navigation Menu (`menu.spec.ts`):** Checks sidebar/menu actions and navigation behavior[cite: 1].

## Project Structure

```text
swag-labs/
├── pom/
│   ├── addcart.page.ts     # Page object for cart interactions
│   ├── checkout.page.ts    # Page object for checkout steps
│   ├── login.page.ts       # Page object for login form & actions
│   ├── menu.page.ts        # Page object for navigation menu
│   └── sort.page.ts        # Page object for product sorting controls
├── addcart.spec.ts         # Cart test specifications
├── checkout.spec.ts        # Checkout test specifications
├── login.spec.ts           # Login test specifications
├── menu.spec.ts            # Menu test specifications
└── sort.spec.ts            # Sorting test specifications
