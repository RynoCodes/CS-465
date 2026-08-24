# CS-456
CS-465 Full Stack Development with MEAN

## **Architecture**

_**Compare and contrast the types of frontend development you used in your full stack project, including Express HTML, JavaScript, and the single-page application (SPA).**
_
Frontend development, that is the end the client directly interacts with, is found thought the project in different forms. Express HTML made up the majority of the static information of the project when it was first created. Over the course of the project, much of it was converted to handlebars or JavaScript. While Express HTML is good for static displays, JavaScript works better for dynamic functionality. JavaScript allows users to fill out forms and interact with the data stored in the database through the application. 

_**Why did the backend use a NoSQL MongoDB database?**_

The backend used a NoSQL MongoDB database because of the ease of implementation and the ability to scale to the functionality of the app. NoSQL databases are able to handle data at higher speeds, are easier for humans to read, and accept a wider range of data than traditional structured databases. 

## **Functionality**

_**How is JSON different from JavaScript and how does JSON tie together the frontend and backend development pieces?**_

JavaScript is a programming language that adds dynamic functionality to webpages. It is at the core of modern web design. JSON, or JavaScript Object Notation, on the other hand, is a data format derived from JavaScript. In other words, JSON holds the data that JavaScript can use. 

_**Provide instances in the full stack process when you refactored code to improve functionality and efficiencies, and name the benefits that come from reusable user interface (UI) components.**_

In the full stack process there were several instances where code was refactored to improve functionality. For example, the header and footer were originally written in HTML and had to be repeated in full on every page. By refactoring the HTML to handlebars partials we were able to save many lines of code throughout the project by reusing the same partials. Similarly,  the trip data was originally hardcoded as HTML. We changed it to a JSON object and used Angular to parse the data. This allowed us to change the display of the data without re-writing the whole HTML page.

## **Testing**

_**Methods for request and retrieval necessitate various types of API testing of endpoints, in addition to the difficulties of testing with added layers of security. Explain your understanding of methods, endpoints, and security in a full stack application.**_

Testing can be done in many different ways. First, by having a robust set of error codes we can see where the breakdown is occurring. Second, by using external tools such as Postman or MongoDB Compass, we can ensure the data is getting to where it needs to go. Third, by using console log statements, we can see if the correct functions are being called when they are supposed to be. Lastly, manually checking the web address to make sure the data is being sent and received as it should be. 

## **Reflection**

_**How has this course helped you in reaching your professional goals? What skills have you learned, developed, or mastered in this course to help you become a more marketable candidate in your career field? **_

This course has helped me have a better understanding of how websites are built and how the backend and frontend work together. It also helped me understand how MongoDB works. Any project I go into is likely going to have a database of some sort, so understanding how it works is essential. I definitely have a lot more to learn about full stack development, but this course has given me a good base to build off of. 
