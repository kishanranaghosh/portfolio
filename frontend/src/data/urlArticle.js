export const urlArticleMarkdown = `> **Black Board:** [Open the visual flowchart](https://jojopen.com/kishanranaghosh/jojo/what-happens-when-you-type-a-url-into-your-browser-n7xrruus)

Have you ever wondered what happens behind the scenes when you type **https://kishanranaghosh.tech** into your browser and press Enter?

You type a URL, press Enter, and within seconds, a complete webpage appears on your screen. Quite interesting, right? Behind that simple interaction, multiple networking protocols, DNS servers, security mechanisms, and browser processes work together.

## 1. The big picture: understanding a URL

Before anything happens, the browser needs to understand the URL you entered. For example:

\`\`\`text
https://kishanranaghosh.tech/path
\`\`\`

A URL consists of different components:

- **Protocol —** https:// tells the browser which communication protocol to use.
- **Domain —** kishanranaghosh.tech identifies the website.
- **Top-level domain (TLD) —** .tech is the top-level domain.
- **Path —** /path identifies a particular resource on the website.

The browser parses the URL and determines how to establish communication with the destination server.

## 2. DNS resolution: finding the server’s IP address

Computers communicate using IP addresses, but people prefer remembering domain names. We remember **google.com**, for example, instead of an IP address. How does the browser find the actual server?

That’s where **DNS (Domain Name System)** comes into the picture. DNS works like the internet’s phonebook: the browser resolves the domain name into an IP address.

### Where does the browser look first?

Before making an external DNS query, the system checks available caches. A simplified lookup sequence is:

1. Browser DNS cache.
2. Operating system DNS cache.
3. Router or local DNS cache, if available.
4. Configured DNS resolver, often provided by an ISP or a public DNS provider.

If the required record is already cached and valid, the browser can reuse it.

### What happens on a cache miss?

If the resolver doesn’t have the required record cached, it may perform a recursive DNS resolution. This generally involves:

- **Root DNS server:** directs the resolver toward the appropriate TLD nameservers.
- **TLD DNS server:** provides information about the domain’s authoritative nameservers.
- **Authoritative DNS server:** returns the DNS record containing the requested IP address.

The resolver returns the result to the client and may cache it according to its TTL (Time To Live). Now the browser knows where to connect.

## 3. TCP three-way handshake: establishing a connection

Having the server’s IP address isn’t enough. Before sending application data over a traditional TCP connection, the client and server establish a connection through the TCP three-way handshake.

![TCP three-way handshake between a client and a server](/blog/tcp-three-way-handshake.png)

The handshake has three steps:

1. **SYN —** The client sends a SYN packet to initiate a TCP connection.
2. **SYN-ACK —** The server acknowledges the request and sends its own synchronization information.
3. **ACK —** The client acknowledges the server.

The TCP connection is now established. TCP provides reliable, ordered byte-stream communication; the handshake establishes the initial connection state and synchronizes sequence numbers.

## 4. TLS handshake: making the connection secure

For an HTTPS website, establishing a TCP connection is only part of the process. The browser also needs to establish a secure communication channel using **TLS (Transport Layer Security)**.

![TLS handshake showing client and server messages](/blog/tls-handshake.png)

During the TLS handshake, the client and server negotiate security parameters and establish shared cryptographic keys. Important operations include:

- Negotiating the TLS version and cipher suite.
- Validating the server’s digital certificate and hostname.
- Performing a key exchange.
- Establishing session keys for encrypted communication.

Once the handshake succeeds, application data can be exchanged securely. Modern TLS 1.3 can complete its handshake in fewer round trips than older TLS versions. HTTP/3 uses QUIC over UDP instead of TCP, so its connection-establishment process is different.

*Image credit: tls-ssl-handshake.png*

## 5. HTTP request: the browser finally sends a request

Now that the connection is ready, the browser can send an HTTP request. For a webpage, it might send an HTTP GET request like this:

\`\`\`http
GET / HTTP/1.1
Host: example.com
User-Agent: Mozilla/5.0
Accept: text/html
Cookie: id=abc123
\`\`\`

Some of the headers:

- **Host:** identifies the requested hostname.
- **User-Agent:** provides information about the client.
- **Accept:** indicates the types of content the client can accept.
- **Cookie:** sends applicable cookies associated with the request.

The server receives the request and processes it. Depending on the application, it might execute backend business logic, query a database, retrieve cached information, communicate with other services, or generate an HTML response. Finally, it sends an HTTP response back to the browser.

## 6. Server response: sending data back

The server responds with an HTTP status code, response headers, and potentially a response body. For example:

\`\`\`http
HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 1250
\`\`\`

The **200 OK** status indicates that the request was successfully processed. Other common status codes include:

- **301 —** Moved Permanently
- **302 —** Found (temporary redirect)
- **400 —** Bad Request
- **401 —** Unauthorized
- **404 —** Not Found
- **500 —** Internal Server Error

The response body might contain HTML, JSON, images, or other resources. For a webpage, the browser receives HTML and starts processing it.

## 7. Browser rendering: turning HTML into a webpage

Receiving HTML doesn’t mean the browser can immediately display the complete webpage. It has to process multiple resources and construct the visual representation.

![A browser interface diagram illustrating page rendering](/blog/browser-rendering.png)

Here’s a simplified overview:

1. **HTML parsing —** The browser parses HTML and constructs the DOM (Document Object Model).
2. **CSS parsing —** It downloads and parses CSS files to construct the CSSOM (CSS Object Model).
3. **Render tree construction —** The browser combines the DOM and CSSOM to determine which elements need to be rendered and how they should look.
4. **Layout —** It calculates the size and position of elements on the page.
5. **Painting —** It determines the visual representation of elements, including text, backgrounds, borders, and other visual properties.
6. **Compositing —** It combines different rendered layers to produce the final screen output.

JavaScript may also execute during this process, modifying the DOM, changing styles, and triggering additional rendering work. The browser may make further HTTP requests for images, fonts, JavaScript files, CSS files, and other resources. And finally, you see the webpage.

## The complete journey

1. You enter a URL.
2. The browser parses the URL.
3. DNS resolution identifies the server’s IP address.
4. A connection is established using TCP.
5. TLS establishes a secure channel for HTTPS.
6. The browser sends an HTTP request.
7. The server processes the request.
8. The server sends an HTTP response.
9. The browser parses resources and renders the webpage.

A simple action, but an incredible amount of engineering happens behind the scenes.

## Final thoughts

As developers, we spend a lot of time writing frontend and backend code. Understanding what happens underneath those abstractions makes us better engineers. Knowing DNS, TCP, TLS, HTTP, and browser rendering helps us debug network issues, optimize application performance, and design better systems.

I created a complete visual flowchart to connect each stage and show how the browser communicates with the server.

> **My biggest takeaway:** The internet isn’t magic. It’s a beautifully designed collaboration of protocols, systems, and engineering decisions.

Keep learning, keep exploring, and never stop asking what happens behind the scenes.

If you found this explanation helpful, feel free to clap, share, and follow me for more practical explorations of computer science and software engineering.

**What’s the next concept you’d like to understand at this level?**`;
