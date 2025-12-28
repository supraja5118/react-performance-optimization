# React Performance Optimization

## Overview
This project demonstrates React performance optimization using:
- `useMemo` to avoid unnecessary expensive calculations
- `useCallback` to prevent unnecessary child component re-renders

## Features
- Displays a large list of products
- Calculates total product price efficiently
- Counter updates without triggering unrelated re-renders

## Optimization Techniques

### useMemo
Used to memoize the total price calculation so it only runs when the product list changes.

### useCallback
Used to memoize the product selection handler so its reference remains stable across renders.

## How to Run
```bash
npm install
npm start
