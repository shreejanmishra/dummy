Task

Build a multi-step form stepper of the following steps:
Step 1
Step 2
Step 3

Basic Requirements

Mandatory requirements
Display the current step and progress.
Each step can have different components.
Implement Next and Previous navigation.
Validate mandatory fields.
Prevent progression if validation fails or make the fields on next page disable.
Preserve entered data when navigating back and forth.
Display a summary on the review screen.
Submit and display a success state.
Maintain a clean and understandable component structure


high level requirements

bundler: vite
library: react 19+
css: tailwind
store: zustand
language: vanilla js
react compiler: yes 

 internal requirements



Folder Structure:

Split the project into functional and presentational components. Presentational components should be dumb components which do not have any logic.

Follow DRY:

Ensure that two or more different components do not have same logic.abstract that common logic into a separate function and use it in the components.


Source of truth: The Zustand store.

Ensure that what data is being processed is fetched from the store and updated to the store.

Ensure WCAG compliance.

The project should have ARIA labels, should be keyboard navigable and content of the page should have proper contrast.

Cross platform accessibility.

This app will be used on multiple platfforms. Windows, android, mac, iOS and with different resolutions. So ensure that all the fonts and colour that we are using is valid for the following platforms.

Future scalibility:
I might added more steps in future, so design the project is such a manner that the scaling can be done with minimal code changes and future verification and testing should be seamless despite the additions.






