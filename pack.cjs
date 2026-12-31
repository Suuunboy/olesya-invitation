// Run with Node.js to refresh the three self-contained HTML invitations.
const fs = require("node:fs");
const path = require("node:path");
const read = file => fs.readFileSync(path.join(__dirname, file), "utf8");
const out = path.join(__dirname,"ready");
fs.mkdirSync(out,{recursive:true});
const types = {webp:"image/webp",png:"image/png",mp3:"audio/mpeg",woff2:"font/woff2"};
const dataUri = file => "data:" + types[file.split(".").pop()] + ";base64," +
  fs.readFileSync(path.join(__dirname, file)).toString("base64");
const css = read("fonts.css") + read("style.css");
const licenses = ["cormorant-garamond","great-vibes","manrope","marck-script"]
  .map(f=>read("assets/"+f+"-LICENSE.txt")).join("\n");
for (const style of ["snow","night","ribbon"]) {
  const html = read("index.html")
    .replace('new URLSearchParams(location.search).get("style")',JSON.stringify(style))
    .replace('<link rel="stylesheet" href="fonts.css">',"")
    .replace('<link rel="stylesheet" href="style.css">',()=>"<style>"+css+"</style>")
    .replace('<script defer src="story.js"></script>',"")
    .replace("</body>",()=>"<script>"+read("story.js")+"</script>\n<!--\n"+licenses+"\n-->\n</body>")
    .replace(/assets\/[\w.-]+\.(?:webp|woff2|png|mp3)/g,file=>{
      if (file.endsWith(".webp") && !({snow:["forest","bears"],night:["night"],ribbon:["bow"]})[style].includes(path.parse(file).name)) return "data:,";
      return dataUri(file);
    });
  fs.writeFileSync(path.join(out,"Olesya-"+style+".html"),html);
}
