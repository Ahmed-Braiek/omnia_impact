## Error Type
Console Error

## Error Message
React has detected a change in the order of Hooks called by FamilyProfileScreen. This will lead to bugs and errors if not fixed. For more information, read the Rules of Hooks: https://react.dev/link/rules-of-hooks

   Previous render            Next render
   ------------------------------------------------------
1. useContext                 useContext
2. useContext                 useContext
3. useState                   useState
4. useState                   useState
5. useState                   useState
6. useState                   useState
7. useState                   useState
8. useState                   useState
9. useEffect                  useEffect
10. useMemo                   useMemo
11. undefined                 useMemo
   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^



    at FamilyProfileScreen (components/family-profile-screen.tsx:123:25)
    at AppContent (app/page.tsx:48:12)
    at AuthGate (app/page.tsx:147:7)
    at Page (app/page.tsx:155:7)

## Code Frame
  121 |
  122 |   // Build display family object from shared data
> 123 |   const family = useMemo(() => ({
      |                         ^
  124 |     id: sharedFamily!.id,
  125 |     name: sharedFamily!.name,
  126 |     referenceNumber: sharedFamily!.referenceNumber,

Next.js version: 16.1.6 (Turbopack)
