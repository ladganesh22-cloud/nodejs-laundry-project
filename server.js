const http = require('http');

const port = "3000";

const fs = require('fs');
const path = require('path');
const validRoutes = ["/", "/home", "/styles.css", "/laundry-logo-with-text-space-your-slogan.png", "/about", "/contact"];
const app = http.createServer((req, res) => {
  // for css
  if (req.url === "/styles.css") {
    res.writeHead(200, { "Content-Type": "text/css" });
    fs.createReadStream(path.join(__dirname, "styles.css")).pipe(res);
    return;
  }

  // For Image
  if (req.url === "/laundry-logo-with-text-space-your-slogan.png") {
    res.writeHead(200, { "Content-Type": "image/png" });
    fs.createReadStream(path.join(__dirname, "laundry-logo-with-text-space-your-slogan.png")).pipe(res);
    return;
  }

  if (req.url.toLowerCase() === '/home') {
    res.write(`
      <!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="styles.css">
  <title>NodeJS Laundry Project</title>
</head>

<body>
  <header>
    <nav>
      <div class="row header-menu">
        <div class="logo">
          <img src="laundry-logo-with-text-space-your-slogan.png"
            alt="Laundry Services">
        </div>
        <div class="menu-icon">
          <ul>
            <li><a href="/home">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
  <section class="home-content">
  <div class="row">
      <h1>This is Home Page</h1><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Delectus vero accusamus animi nobis in consectetur atque quas tenetur libero quo quibusdam cumque pariatur nisi quidem, consequuntur ex ducimus illum! Maxime!
    Sint beatae placeat repudiandae cumque tenetur optio soluta maiores at, ipsum libero, ratione quod dolores asperiores cupiditate vero harum quia.Tempora sit incidunt facere.Ut, quibusdam.Accusamus atque optio enim.
    Tempore nulla et maiores eligendi voluptate qui minima placeat repellendus sit culpa temporibus sapiente, assumenda, hic cumque laudantium, consectetur voluptates necessitatibus.Provident, necessitatibus quibusdam ipsa tempore ratione consequuntur cumque assumenda.
    Repellat vitae laboriosam rem repellendus qui molestiae a maxime repudiandae rerum.Laborum ullam, fugit doloremque porro culpa distinctio exercitationem tenetur odit, sapiente sint iste perspiciatis quo ? Dolor veniam autem dignissimos.
    Alias vitae molestiae nulla minus rerum et eos numquam cumque possimus deserunt accusamus id consequuntur nobis dolores aliquam tenetur excepturi, totam voluptate dignissimos illum neque non in, impedit aperiam! Ab!
    Provident corrupti similique et, aliquam voluptate aliquid totam, debitis reiciendis dolore perferendis modi fugiat veritatis ullam accusantium! Quo vel ipsam non natus rem, necessitatibus recusandae tempore soluta, quia, assumenda laudantium.
    Nam tempora sapiente quo sunt, deserunt tenetur ipsum sit reiciendis natus <p>
  </div>
  </section>
</body>
</html>`);
    return res.end();
  }

  if (req.url.toLowerCase() === '/about') {
    res.write(`
      <!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="styles.css">
  <title>NodeJS Laundry Project</title>
</head>

<body>
  <header>
    <nav>
      <div class="row header-menu">
        <div class="logo">
          <img src="laundry-logo-with-text-space-your-slogan.png"
            alt="Laundry Services">
        </div>
        <div class="menu-icon">
          <ul>
            <li><a href="/home">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
  <section class="home-content">
  <div class="row">
      <h1>This is About us Page</h1>
      <p>Praesentium nobis cupiditate illo error sapiente adipisci molestiae esse reiciendis consequuntur voluptatibus rerum odit inventore laborum odio mollitia est, architecto impedit a sint perspiciatis ullam vero. Possimus non consectetur unde.
    Eligendi autem ducimus voluptate dicta nostrum dolor quae nulla! Iusto ipsa velit optio saepe eum cumque nam, possimus magni doloribus ducimus sequi sunt! Eos amet libero, adipisci blanditiis saepe aliquam!
    Quod sit provident voluptates nostrum, quo unde qui pariatur, repellat similique reprehenderit mollitia. Fugiat repellendus quam amet hic vel? Vitae nihil corporis officia aperiam explicabo tempore sapiente odio, beatae ratione!
    Ea aliquam, sit provident, ratione exercitationem consequatur reprehenderit dicta, ut error quisquam sint molestias explicabo commodi in repellat tempora incidunt! Non doloremque hic error deserunt voluptas rem dicta minus quo.
    Maiores excepturi distinctio sunt natus repudiandae, accusamus minima exercitationem cum quae possimus esse similique asperiores unde doloribus voluptate inventore quos aliquid consequatur, harum facilis ea provident. Sapiente odit asperiores dicta?
    Voluptatem quisquam nulla odit consequuntur, culpa quae placeat aliquid nemo magni neque architecto laborum sapiente enim incidunt, quos ipsam nostrum nihil, earum mollitia amet ex! Ipsum dignissimos numquam fuga nemo?
</p>
  </div>
  </section>
</body>
</html>`);
    return res.end();
  }

  if (req.url.toLowerCase() === '/contact') {
    res.write(`
      <!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="styles.css">
  <title>NodeJS Laundry Project</title>
</head>

<body>
  <header>
    <nav>
      <div class="row header-menu">
        <div class="logo">
          <img src="laundry-logo-with-text-space-your-slogan.png"
            alt="Laundry Services">
        </div>
        <div class="menu-icon">
          <ul>
            <li><a href="/home">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
  <section class="home-content">
  <div class="row">
      <h1>This is Contact Page</h1><p>voluptatibus nemo omnis neque blanditiis impedit eos error repellat sunt molestias id placeat quibusdam, quisquam dolore quaerat rem laboriosam adipisci distinctio assumenda. A recusandae ducimus doloremque.
    Eaque officia numquam quo minus sequi dolores quae! At reiciendis enim ratione minus assumenda unde! Quia voluptate asperiores deserunt doloribus cum eos nemo rem! Reprehenderit culpa eius tempore exercitationem minus!
    Obcaecati sed quos distinctio doloribus ex ab eum odio, neque corrupti veniam aspernatur voluptate, iure quasi sunt magni fugit et consequuntur nobis itaque omnis? Adipisci alias doloribus dolores? Reiciendis, vero!
    In eius accusantium odio vel, fugit numquam voluptatem sunt error dolore, dicta, reiciendis iure temporibus adipisci porro omnis harum. Harum porro et ducimus enim ab nihil, repellat sapiente inventore aliquam?
    Perspiciatis sapiente reiciendis delectus praesentium</p>
  </div>
  </section>
</body>
</html>
      `);
    return res.end();
  }

  if (!validRoutes.includes(req.url)) {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.write('<h1>This is Error Page</h1>');
    return res.end();
  }

  res.writeHead(200, { "Content-Type": "text/html" });

  res.write(`
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="styles.css">
  <title>NodeJS Laundry Project</title>
</head>

<body>
  <header>
    <nav>
      <div class="row header-menu">
        <div class="logo">
          <img src="laundry-logo-with-text-space-your-slogan.png"
            alt="Laundry Services">
        </div>
        <div class="menu-icon">
          <ul>
            <li><a href="/home">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
   <section class="home-content">
  <div class="row">
      <h1>This is Home Page</h1><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Delectus vero accusamus animi nobis in consectetur atque quas tenetur libero quo quibusdam cumque pariatur nisi quidem, consequuntur ex ducimus illum! Maxime!
    Sint beatae placeat repudiandae cumque tenetur optio soluta maiores at, ipsum libero, ratione quod dolores asperiores cupiditate vero harum quia.Tempora sit incidunt facere.Ut, quibusdam.Accusamus atque optio enim.
    Tempore nulla et maiores eligendi voluptate qui minima placeat repellendus sit culpa temporibus sapiente, assumenda, hic cumque laudantium, consectetur voluptates necessitatibus.Provident, necessitatibus quibusdam ipsa tempore ratione consequuntur cumque assumenda.
    Repellat vitae laboriosam rem repellendus qui molestiae a maxime repudiandae rerum.Laborum ullam, fugit doloremque porro culpa distinctio exercitationem tenetur odit, sapiente sint iste perspiciatis quo ? Dolor veniam autem dignissimos.
    Alias vitae molestiae nulla minus rerum et eos numquam cumque possimus deserunt accusamus id consequuntur nobis dolores aliquam tenetur excepturi, totam voluptate dignissimos illum neque non in, impedit aperiam! Ab!
    Provident corrupti similique et, aliquam voluptate aliquid totam, debitis reiciendis dolore perferendis modi fugiat veritatis ullam accusantium! Quo vel ipsam non natus rem, necessitatibus recusandae tempore soluta, quia, assumenda laudantium.
    Nam tempora sapiente quo sunt, deserunt tenetur ipsum sit reiciendis natus <p>
  </div>
  </section>
</body>

</html>


    `)
  return res.end();
});

app.listen(port, () => {
  console.log(`this is laundary project running http://localhost:${port}`);
})
