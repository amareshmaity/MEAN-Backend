
Porject Name: URL Shortner
-------------

Description: 
------------
Design a URL shortner service that takes in a valid URL and returns a shortened URL redirecting the user to the previously provided URL.
Also keep track of total visits/clicks on the URL


Routes:
-------
O POST/URL - Generates a new short URL and returns the shortened URL in the format example.com/random-id.

O GET/:id - Redirects the user to the original URL

O GET/URL/analytics/:id - Returns the clicks for the provided short id.




Notes:
------
O Bitly is a website for URL shortner: https://bitly.com/

O To make url shortner, you should use npm shortid service: npmjs.com > search for nanoid : https://github.com/ai/nanoid/blob/main/README.id-ID.md

O install nano id => npm i shortid (here nano id is not working, that's why i use shortid)


Show the output:
----------------
Use below url for individual requests

O post request: http://localhost:8001/url
O get request : http://localhost:8001/shortid