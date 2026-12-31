import Script from "next/script";

// Smartsupp live chat. The key is public by design: it is sent to every visitor's browser.
// The script id must not be "smartsupp": the loader would see it as window.smartsupp and skip.
const loader = `
var _smartsupp = _smartsupp || {};
_smartsupp.key = '165e46230b47f805515279fee4bcf273858af9d3';
window.smartsupp||(function(d) {
  var s,c,o=smartsupp=function(){ o._.push(arguments)};o._=[];
  s=d.getElementsByTagName('script')[0];c=d.createElement('script');
  c.type='text/javascript';c.charset='utf-8';c.async=true;
  c.src='https://www.smartsuppchat.com/loader.js?';s.parentNode.insertBefore(c,s);
})(document);
`;

export function LiveChat() {
  return (
    <>
      <Script id="live-chat-loader" strategy="afterInteractive">
        {loader}
      </Script>
      <noscript>
        Powered by{" "}
        <a href="https://www.smartsupp.com" target="_blank" rel="noopener">
          Smartsupp
        </a>
      </noscript>
    </>
  );
}
