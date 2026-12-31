(()=>{"use strict";module.exports=[83345,a=>{var b=a.i(47909),c=a.i(74017),d=a.i(96250),e=a.i(59756),f=a.i(61916),g=a.i(74677),h=a.i(69741),i=a.i(16795),j=a.i(87718),k=a.i(95169),l=a.i(47587),m=a.i(66012),n=a.i(50304),o=a.i(70101),p=a.i(26937),q=a.i(10372),r=a.i(93695),s=a.i(9580);a.i(52474);var t=a.i(220);let u=new b.AppRouteRouteModule({definition:{kind:c.f.APP_ROUTE,page:"/sitemap.xml/route",pathname:"/sitemap.xml",filename:"sitemap--route-entry",bundlePath:""},distDir:".next",relativeProjectDir:"",resolvedPagePath:"[project]/src/app/sitemap--route-entry.js",nextConfigOutput:"standalone",userland:()=>a.r(87576),...{}}),{workAsyncStorage:v,workUnitAsyncStorage:w,serverHooks:x}=u;a.s(["handler",0,async function(a,b,d){d.requestMeta&&(0,e.R)(a,d.requestMeta),u.isDev&&(0,e.i)(a,"devRequestTimingInternalsEnd",process.hrtime.bigint());let v="/sitemap.xml/route";v=v.replace(/\/index$/,"")||"/";let{instrumentation:w}=await u.ensureInstrumentation(a,{deferSpans:!0});return u.traceRequest(a,{tracer:(0,f.v)(),spanName:`${a.method||"GET"} ${v}`,httpTarget:a.url,instrumentation:w},(w,x)=>(async function(a,b,d,v,w,x,y){let z=await u.prepare(a,b,{srcPage:v,multiZoneDraftMode:w});if(!z)return b.statusCode=400,b.end("Bad Request"),null==d.waitUntil||d.waitUntil.call(d,Promise.resolve()),null;let{buildId:A,deploymentId:B,params:C,nextConfig:D,parsedUrl:E,isDraftMode:F,prerenderManifest:G,routerServerContext:H,isOnDemandRevalidate:I,revalidateOnlyGenerated:J,resolvedPathname:K,clientReferenceManifest:L,serverActionsManifest:M,previewProps:N}=z,O=(0,h.f)(v),P=!!G.routes[K]&&(u.isDev||(0,s.f)(K,u.cacheOwner,G.routes[K])),Q=!!(G.dynamicRoutes[O]||P);if(Q&&!F){let c=G.dynamicRoutes[O];if(c&&!1===c.fallback&&!P){if(D.adapterPath)return await (async()=>((null==H?void 0:H.render404)?await H.render404(a,b,E,!1):b.end("This page could not be found"),null))();throw new r.NoFallbackError}}let R=null;!Q||u.isDev||F||(R="/index"===(R=K)?"/":R),M&&L&&(0,g.f)({page:v,clientReferenceManifest:L,serverActionsManifest:M});let S=a.method||"GET",T=(0,f.v)(),U=!!(null==H?void 0:H.isWrappedByNextServer),V=!!(0,e.w)(a,"minimalMode"),W=(0,e.w)(a,"incrementalCache")||await u.getIncrementalCache(a,D,N,G,V);null==W||W.resetRequestCache(),globalThis.__incrementalCache=W;let X={params:C,previewProps:N,renderOpts:{experimental:{authInterrupts:!!D.experimental.authInterrupts,useCacheTimeout:D.experimental.useCacheTimeout,durableUseCacheEntries:!!D.experimental.durableUseCacheEntries},cacheComponents:!!D.cacheComponents,validationLevel:D.experimental.instantInsights.validationLevel,isDraftMode:F,incrementalCache:W,hmrRefreshHash:(0,e.w)(a,"hmrRefreshHash"),cacheLifeProfiles:D.cacheLife,staticPageGenerationTimeout:D.staticPageGenerationTimeout,waitUntil:d.waitUntil,onClose:a=>{b.closed?a():b.once("close",a)},onAfterTaskError:void 0},sharedContext:{buildId:A,deploymentId:B}},Y=new i.x(a),Z=new i.e(b),$=j.k.fromNodeNextRequest(Y,(0,j.t)(b)),_=async({previousCacheEntry:c})=>{try{if(!V&&I&&J&&!c)return b.statusCode=404,b.setHeader("x-nextjs-cache","REVALIDATED"),b.end("This page could not be found"),null;let e=null===R?await u.handle($,X):await u.prerender($,X);a.fetchMetrics=X.renderOpts.fetchMetrics;let f=X.renderOpts.pendingWaitUntil;f&&d.waitUntil&&(d.waitUntil(f),f=void 0);let g=X.renderOpts.collectedTags;if(!Q)return await (0,m.f)(Y,Z,e,f),null;{let a=await e.blob(),b=(0,o.S)(e.headers);g&&(b[q.M]=g),!b["content-type"]&&a.type&&(b["content-type"]=a.type);let c=void 0!==X.renderOpts.collectedRevalidate&&!(X.renderOpts.collectedRevalidate>=q.Q)&&X.renderOpts.collectedRevalidate,d=void 0===X.renderOpts.collectedExpire||X.renderOpts.collectedExpire>=q.Q?!1!==c&&c>0?D.expireTime:void 0:X.renderOpts.collectedExpire;return{value:{kind:t.x.APP_ROUTE,status:e.status,body:Buffer.from(await a.arrayBuffer()),headers:b},cacheControl:{revalidate:c,expire:d}}}}catch(b){throw(null==c?void 0:c.isStale)&&await u.onRequestError(a,b,{routerKind:"App Router",routePath:v,routeType:"route",revalidateReason:(0,l.f)({isStaticGeneration:null!==R,isOnDemandRevalidate:I})},!1,H),b}};U||void 0===a.url||null==x||x.setAttribute("http.target",a.url),await (async e=>{try{var g,h;let e=await u.handleResponse({req:a,nextConfig:D,cacheKey:R,routeKind:c.f.APP_ROUTE,isFallback:!1,previewProps:N,prerenderManifest:G,isRoutePPREnabled:!1,isOnDemandRevalidate:I,revalidateOnlyGenerated:J,responseGenerator:_,waitUntil:d.waitUntil,isMinimalMode:V});if(null!==e&&"error"in e)throw e.error;if(!Q)return;if((null==e||null==(g=e.value)?void 0:g.kind)!==t.x.APP_ROUTE)throw Error(`Invariant: app-route received invalid cache entry ${null==e||null==(h=e.value)?void 0:h.kind}`);V||b.setHeader("x-nextjs-cache",I?"REVALIDATED":e.isMiss?"MISS":e.isStale?"STALE":"HIT"),F&&b.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let f=(0,o.G)(e.value.headers);V&&Q||f.delete(q.M),!e.cacheControl||b.getHeader("Cache-Control")||f.get("Cache-Control")||f.set("Cache-Control",(0,p.f)(e.cacheControl));let i=e.value.status||200,j=(0,n.f)(i)?null:e.value.body;await (0,m.f)(Y,Z,new Response(j,{headers:f,status:i}));return}catch(c){if(c instanceof r.NoFallbackError||await u.onRequestError(a,c,{routerKind:"App Router",routePath:O,routeType:"route",revalidateReason:(0,l.f)({isStaticGeneration:null!==R,isOnDemandRevalidate:I})},!1,H),Q)throw c;if(b.headersSent){if(e){let a=c instanceof Error?c:Error("Unknown app route error");e.recordException(a),e.setStatus({code:f.J.ERROR,message:a.message}),e.setAttribute("error.type",a.name)}b.writableEnded||b.destroyed||b.end()}else await (0,m.f)(Y,Z,new Response(null,{status:500}));return}finally{(()=>{if(!e)return;let a=b.statusCode;e.setAttributes({"http.status_code":a,"next.rsc":!1}),a&&a>=500&&(e.setStatus({code:f.J.ERROR}),e.setAttribute("error.type",a.toString()));let c=T.getRootSpanAttributes();if(!c)return;if(c.get("next.span_type")!==k.q.handleRequest)return console.warn(`Unexpected root span type '${c.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let d=c.get("next.route")||O,g=`${S} ${d}`;e.setAttributes({"next.route":d,"http.route":d,"next.span_name":g}),e.updateName(g),y&&y!==e&&(y.setAttribute("http.route",d),y.updateName(g))})()}})(x)})(a,b,d,v,!1,w,x))},"patchFetch",0,function(){return(0,d.f)({workAsyncStorage:v,workUnitAsyncStorage:w})},"routeModule",0,u,"serverHooks",0,x,"workAsyncStorage",0,v,"workUnitAsyncStorage",0,w])},87576,a=>{return a.a(async(b,c)=>{try{var d=a.i(79512),e=a.i(63034),f=b([d,e]);[d,e]=f.then?(await f)():f,a.s(["GET",()=>d.f,"dynamic",()=>e.dynamic]),c()}catch(a){c(a)}},!1)},79512,a=>{return a.a(async(b,c)=>{try{var d=a.i(89171),e=a.i(63034),f=a.i(73853),g=b([e]);if([e]=g.then?(await g)():g,"function"!=typeof e.default)throw Error('Default export is missing in "./sitemap.ts"');a.s(["f",0,async function(){let a=await (0,e.default)(),b=(0,f.resolveRouteData)(a,"sitemap");return new d.NextResponse(b,{headers:{"Content-Type":"application/xml","Cache-Control":"public, max-age=0, must-revalidate"}})}]),c()}catch(a){c(a)}},!1)},63034,a=>{return a.a(async(b,c)=>{try{var d=a.i(33252),e=a.i(56243),f=a.i(32791),g=a.i(43793),h=a.i(81527),i=b([g,h]);[g,h]=i.then?(await i)():i,a.s(["default",0,async function(){let a=process.env.AUTH_URL??"http://localhost:3000",[b,c]=await Promise.all([(0,h.f)(),g.f.product.findMany({where:{active:!0},select:{slug:!0,updatedAt:!0}})]);return[...["/","/shop","/about","/contact","/faq","/blog","/directory",...Object.keys(e.f).map(a=>`/${a}`),...d.f.map(a=>`/blog/${a.slug}`),...b.map(a=>(0,f.f)({category:a.slug}))].map(b=>({url:new URL(b,a).toString()})),...c.map(b=>({url:new URL(`/product/${b.slug}`,a).toString(),lastModified:b.updatedAt}))]},"dynamic",0,"force-dynamic"]),c()}catch(a){c(a)}},!1)},33252,a=>{let b=[[/\bpre-rolls?\b/i,"/shop/pre-rolls"],[/\bcartridges?\b/i,"/shop/cartridges"],[/\bedibles\b/i,"/shop/edibles"],[/\bconcentrates\b/i,"/shop/concentrates"],[/\btopicals\b/i,"/shop/topicals"],[/\bflower\b/i,"/shop/flower"],[/\bvapes\b/i,"/shop/vapes"],[/\b(total THC|potency)\b/i,"/blog/reading-thc-and-cbd-percentages"],[/\baromas?\b/i,"/blog/what-are-terpenes"],[/\bprice per gram\b/i,"/blog/price-per-gram"],[/\bdriv(e|ing)\b/i,"/blog/cannabis-and-driving"],[/\bchildren and pets\b/i,"/blog/keeping-edibles-away-from-children"],[/\bdelivery\b/i,"/delivery"],[/\breturns? (page|policy)\b/i,"/returns"],[/\bdiscounts?\b/i,"/blog/how-our-discounts-work"],[/\b(or older|legal age)\b/i,"/age-policy"]],c=/(\[[^\]]+\]\([^)]*\))/,d={flower:[{slug:"cannabis-flower-basics",title:"Cannabis flower: a plain guide for first-time shoppers",excerpt:"What flower is, what the label tells you, and how to compare one jar with another.",body:`Flower is the dried and cured bud of the cannabis plant. It is the oldest format on the shelf and still the one most other products are made from.

## What the label tells you

- Name: the grower's name for the variety
- Type: indica, sativa or hybrid
- THC and CBD: the measured share of each, as a percentage
- Weight: how much is in the pack

## How to compare

Start with the weight, then the price, then the potency. A higher THC figure means a stronger product, not automatically a better one. Aroma, freshness and how the bud was cured matter just as much to many people.

## A closer look at the bud

Good flower is usually easy to recognise once you know what to look for. The buds should hold their shape, feel dry to the touch and give a little when pressed instead of turning to powder. A frosted appearance comes from tiny resin glands called trichomes. Colour varies widely between varieties, from pale green to deep purple, so colour alone says nothing about quality.

## Questions to ask yourself before you buy

- How often will I use it, and will I finish the pack while it is fresh?
- Do I want to prepare it myself, or would a pre-roll suit me better?
- Have I used something of this strength before?
- Is there an aroma I already know I enjoy?

## Making a first purchase

Pick a small pack in a moderate strength rather than the biggest or most potent one. Try it on a quiet day, in a place where you are comfortable and have no reason to drive. Afterwards, write down the name, the producer and what you thought of it. After three or four purchases those notes will guide you better than any label on the shelf.

## Looking after what you buy

Once opened, keep flower sealed, cool and out of direct light. Leave it in its labelled container so the batch details stay with the product. Our guide to [keeping flower fresh](/blog/storing-cannabis-flower) covers this in more detail.

Browse the [flower shelf](/shop/flower) and open any product to see its full details.`},{slug:"indica-sativa-hybrid-explained",title:"Indica, sativa and hybrid: what the words mean",excerpt:"Three labels you will see on almost every product, and how much weight to put on them.",body:`The words indica and sativa began as descriptions of how plants look and grow. Indica plants tend to be short and broad-leaved. Sativa plants tend to be tall with narrow leaves. Hybrids are crosses of the two.

## What the label can and cannot tell you

Shops use these words as a quick way to sort the shelf. They are a rough guide, not a promise. Two products with the same type can differ a great deal, because the mix of compounds varies between varieties and even between harvests.

## A sensible way to use them

Use the type to narrow your choice, then read the potency and description. Keep a short note of what you bought and whether you liked it.

## Where the names come from

Botanists used the words long before shops did, to separate plants by shape, leaf and growing habit. Over many decades growers crossed these plants again and again to improve yield, aroma and hardiness. As a result, very little on a modern shelf is purely one or the other, and the label often reflects the family history of a variety rather than a laboratory measurement.

## What matters more than the type

- Potency: the THC and CBD figures for the batch in front of you
- Amount: how much you actually use
- Format: an edible and a vape behave very differently
- You: sleep, food, mood and experience all play a part

## A simple experiment

If you want to learn your own preferences, change one thing at a time. Buy the same format and a similar strength from two different types on two separate occasions, and compare your notes. It is a far better guide than a general rule someone else has told you.

## Common questions

Is a hybrid always half and half? No. A hybrid may lean heavily one way, and labels do not always say which. Can the same name be listed differently elsewhere? Yes, because there is no single authority that decides it. Read [what a strain name does and does not tell you](/blog/strain-names) for more.

Filter by type: [indica](/shop?strain=indica), [sativa](/shop?strain=sativa) or [hybrid](/shop?strain=hybrid).`},{slug:"reading-thc-and-cbd-percentages",title:"How to read THC and CBD percentages",excerpt:"The two numbers on every label, what they measure and where people go wrong.",body:`THC and CBD are two of many compounds found in cannabis. THC is the one mainly responsible for the intoxicating effect. CBD is not intoxicating in the same way.

## Percentages

For flower, the figure is the share of the dry weight. A 1 g bud at 20% THC holds about 200 mg of THC in total. Not all of it reaches you: how a product is used changes how much is absorbed.

## Common mistakes

- Buying only on the highest number
- Comparing a flower percentage with an edible's milligrams
- Assuming two products with equal THC will feel the same

## Why you may see two or three numbers

Raw cannabis holds most of its THC as THCA, which becomes THC when heated. Some labels list THC, some list THCA and some list total THC, which estimates what is available after heating. When comparing two products, make sure you are comparing the same measure.

## A worked example

Take a 3.5 g pack labelled 20% total THC. Twenty percent of 3.5 g is 0.7 g, or about 700 mg in the whole pack. A tenth of a gram from that pack holds around 20 mg. Seeing it in milligrams often makes people rethink how much they need.

## Ratios

Some products list CBD alongside THC as a ratio, such as 1:1. It tells you the balance between the two, not the overall strength. A low-strength and a high-strength product can share the same ratio.

## Testing and variation

Figures come from testing a sample of a batch. Another batch of the same variety may read differently, and buds within one jar are not identical. Treat the number as a good estimate rather than an exact promise, and check the label on the pack you receive.

## A sensible rule for choosing

If you do not know your tolerance, choose lower. You can always take a little more on another occasion, but you cannot take it back.

If you are new, or returning after a break, choose a lower figure and go slowly. See the [whole menu](/shop) and compare the numbers on each card.`},{slug:"what-are-terpenes",title:"Terpenes: where the aroma comes from",excerpt:"Why one flower smells of citrus and another of pine, and what that means for shopping.",body:`Terpenes are aromatic compounds made by many plants. They give lemons their sharpness, pine trees their resin smell and lavender its scent. Cannabis makes many of them.

## Names you may see

- Limonene: citrus
- Pinene: pine
- Myrcene: earthy and herbal
- Caryophyllene: peppery
- Linalool: floral

## Why it helps

Aroma is often a better memory aid than a strain name. If you enjoyed something that smelled of citrus, you have a useful clue for next time. Not every label lists terpenes, so ask us if you want to know more about a product.

## Why plants make them

Plants use aromatic compounds to attract some creatures and discourage others, and to cope with stress. In cannabis they are produced mainly in the same resin glands that hold cannabinoids, which is why handling buds roughly can cost you aroma as well as resin.

## How they are lost

Terpenes evaporate easily. Heat, air and light all reduce them over time, so a well-sealed jar kept in a cool place will smell better for longer than one left on a sunny shelf. Very harsh drying strips them too, which is one reason careful curing matters.

## Building your own aroma vocabulary

- Smell before you use, and name the first thing that comes to mind
- Note whether it reminds you of fruit, wood, spice, flowers or fuel
- Record the variety and producer beside your note
- Look for the same family of aromas next time

## A word of caution

You will find many claims online about what each terpene does to a person. The evidence for most of them is limited, so we do not make those promises here. Use aroma to help you choose what you enjoy, and leave health questions to a medical professional.

Read descriptions on the [flower shelf](/shop/flower), where many names hint at the aroma.`},{slug:"whole-flower-small-buds-ground",title:"Whole flower, small buds or ground: which to buy",excerpt:"Three ways flower is packed, and who each one suits.",body:`The same plant can reach the shelf in different shapes.

## Whole flower

Full-sized buds. They keep their aroma well and look the part. Choose this if you like to inspect and grind your own.

## Small buds

Smaller flowers from the same plant, sometimes called popcorn. They are often priced lower and work just as well once ground.

## Ground flower

Already broken up and ready to use. It saves time, though it dries out faster, so buy what you will use soon.

## Choosing

## Freshness and surface area

The more a bud is broken up, the more of it is exposed to air. Whole flower therefore holds its aroma longest, small buds come close behind and ground flower fades the quickest. If you buy ground, choose a smaller pack and use it soon after opening.

## Price and value

Small buds and ground flower are often cheaper per gram. The saving is real if you were going to grind everything anyway. Check the potency figure, because it can differ from the whole flower of the same variety.

## Grinding tips for whole flower

- Break off only what you need
- A few turns of the grinder are enough, as powder burns harshly
- Remove stems, which can tear rolling paper
- Keep the grinder clean so old residue does not flavour fresh flower

## What to inspect when it arrives

Check that the seal is unbroken, the weight on the label matches your order and the batch details are present. The contents should smell of the plant, not of damp or mildew. If something looks wrong, do not use it, and see our [returns page](/returns).

If convenience matters most, go ground. If you keep flower for a while, go whole. Compare the options on the [flower shelf](/shop/flower), or skip preparation altogether with [pre-rolls](/shop/pre-rolls).`},{slug:"storing-cannabis-flower",title:"Keeping flower fresh at home",excerpt:"Light, air, heat and moisture are what spoil flower. Here is how to limit them.",body:`Good storage keeps aroma and texture for longer.

## The four things to control

- Light breaks compounds down, so use an opaque or dark-stored container
- Air dries flower out, so close the lid properly
- Heat speeds up ageing, so keep it away from windows and appliances
- Moisture invites mould, so never store it damp

## Containers

A sealed glass jar in a cool cupboard is hard to beat. Avoid the fridge and freezer: temperature changes can cause condensation.

## Safety first

Keep every cannabis product locked away from children and pets, in its labelled pack. Throw away anything that smells musty or shows visible mould.

## Choosing the right container

Glass with an airtight lid is a good choice because it does not react with the contents or build up static. Match the size of the jar to the amount: a large jar holding a little flower is mostly air. Many original packs are resealable and work well if closed properly.

## Where to keep it

A drawer or cupboard away from the cooker, radiator, bathroom steam and sunny windows is ideal. Cars are a poor choice, since they heat quickly and carrying cannabis in a vehicle may be restricted where you live.

## Habits that help

- Open the container only when you need something
- Do not mix old and new flower in one jar
- Keep different varieties apart so their aromas stay distinct
- Write the purchase date on the pack

## Households with children or pets

Airtight is not the same as childproof. Put the container inside a lockable box or cupboard, high up and out of sight. Tell other adults in the home what it is. If a child or pet gets into any product, call emergency services, poison control or a vet straight away.

Buying smaller amounts more often is the easiest way to stay fresh. See pack sizes on the [flower shelf](/shop/flower).`},{slug:"choosing-a-flower-pack-size",title:"Choosing a pack size: from one gram upward",excerpt:"How to match the amount you buy to how often you use it.",body:`Flower is sold by weight, and pack size changes both price and freshness.

## Small packs

A gram or an eighth (3.5 g) lets you try a variety before committing. It is the sensible choice for something new.

## Larger packs

A quarter or half ounce usually costs less per gram. It only saves money if you use it while it is still fresh, and you must stay within the legal purchase and possession limits where you live.

## A simple rule

## Common sizes and names

- 1 g: a single trial
- 3.5 g: an eighth of an ounce, the most common pack
- 7 g: a quarter
- 14 g: a half ounce
- 28 g: a full ounce, where permitted

## Working out how long a pack will last

Think about an ordinary week rather than your busiest one. Multiply the number of occasions by the amount you use each time. If a pack would take several months to finish, a smaller one will almost certainly give you a better experience.

## Legal limits

Most places that allow sales set a limit on how much can be bought in one transaction or day, and how much you may carry. Limits differ, and some count concentrates and edibles by a different rule. Check the law where you live before building a large order.

## Variety against volume

Two smaller packs of different varieties cost a little more per gram than one large pack, but they let you compare side by side. That is often money well spent while you are still finding out what you like. Use the [price per gram guide](/blog/price-per-gram) to compare offers fairly.

Buy small when exploring, larger when you already know you like it. Each product card shows the weight, so you can work out the price per gram before adding it to your cart on the [flower shelf](/shop/flower).`},{slug:"what-curing-means",title:"What curing is and why it matters",excerpt:"The slow stage between harvest and shelf that shapes aroma and texture.",body:`After harvest, cannabis is dried and then cured. Drying removes most of the water. Curing is a slower rest in controlled conditions that lets the remaining moisture even out.

## What good curing gives

- A fuller aroma
- Buds that are dry to the touch but not brittle
- A more even burn

## Signs of a problem

Flower that crumbles to dust has been over-dried or stored badly. Flower that feels damp or smells like hay or mildew was not finished properly. Do not use anything with visible mould.

## What happens during drying

Freshly cut plants are mostly water. Growers usually hang them or lay them out in a dark, ventilated room where temperature and humidity are controlled. Drying too fast can trap a grassy smell, while drying too slowly invites mould.

## What happens during curing

Once dry on the outside, the buds are rested in closed containers that are opened from time to time. Moisture from the centre moves outward and excess escapes. This stage can last weeks. Patience is one of the things that separates carefully produced flower from rushed flower.

## How to judge the result

- A small stem should snap rather than bend
- The bud should spring back slightly when pressed
- The aroma should be clear and pleasant
- There should be no white, grey or fuzzy growth

## Keeping the cure

Your storage cannot improve a poor cure, but it can ruin a good one. Keep the pack sealed, cool and dark. Do not add fruit peel or damp cloth to soften dry flower, as this is an easy way to introduce mould.

Curing happens before the product reaches us, but storage afterwards is up to you. Browse [flower](/shop/flower) and store it in a sealed container once opened.`}],"pre-rolls":[{slug:"pre-rolls-explained",title:"Pre-rolls explained: ready-made and ready to go",excerpt:"What is inside a pre-roll, the main styles and what to check before buying.",body:`A pre-roll is ground cannabis already rolled in paper, usually with a filter tip. There is nothing to grind or prepare.

## The main styles

- Singles: one pre-roll, often half a gram or a gram
- Packs: several small ones in a tin or box
- Infused: flower with added concentrate, and much stronger

## What to check

Look at the total weight, the type and the THC figure. For packs, check the count as well as the weight. For infused products, expect a higher potency than plain flower.

## Why people choose them

Pre-rolls remove every step between buying and using. They suit people who do not want to buy a grinder and papers, who want a consistent portion, or who would like to try a variety without committing to a whole pack of flower.

## Reading a pre-roll label

- Net weight, and the number of pre-rolls if it is a pack
- Variety and type
- THC and CBD figures
- Whether it is infused, and with what
- Batch and packaging dates

## Using one sensibly

You do not have to finish a pre-roll in one go. Take a small draw, wait a few minutes and see how you feel. Put it out in an ashtray and keep the rest in its tube if the maker's packaging allows. Use it only where the law permits, away from children and people who have not agreed to be around smoke.

## A health note

Smoke of any kind irritates the lungs. If you would rather not inhale smoke, look at [edibles](/blog/edibles-start-low-go-slow) and read about their slower timing first.

Browse all [pre-rolls](/shop/pre-rolls).`},{slug:"single-or-multipack-pre-rolls",title:"Single pre-roll or multipack?",excerpt:"When one is enough, and when a tin of small ones makes more sense.",body:`Both formats hold the same kind of product. The difference is portion and freshness.

## Choose a single when

- You want to try a variety once
- You will share it on one occasion
- You prefer to buy only what you need

## Choose a pack when

- You want small portions you can finish in one sitting
- You already know you like the variety
- You want the rest to stay sealed until later

## Comparing the cost

Work out the total weight in each option and divide the price by it. A five pack of half gram pre-rolls holds 2.5 g, so compare it with two and a half singles of one gram, not with one. Packs often come out ahead on price per gram, though not always.

## Consistency

A multipack is normally filled from one batch, so each pre-roll should be much like the others. Buying singles of different varieties gives you a chance to compare, at the cost of some consistency.

## Portion control

Small pre-rolls make it easier to decide in advance how much you will use. That is helpful for newer users and for anyone who tends to finish whatever is lit.

## Travel and storage

- A tin protects small pre-rolls from being crushed
- Keep the label with the pack
- Close the lid firmly after taking one out
- Never leave a tin where a child could mistake it for sweets

If you only use cannabis now and then, a single is less likely to dry out before you return to it.

A lit and put-out pre-roll loses flavour, so smaller ones often waste less. Compare singles and packs on the [pre-roll shelf](/shop/pre-rolls).`},{slug:"infused-pre-rolls",title:"Infused pre-rolls: handle with respect",excerpt:"Added concentrate makes these far stronger than the plain kind.",body:`An infused pre-roll combines flower with a concentrate such as distillate, resin, rosin or kief. It may be mixed through the flower or coated on the outside.

## Why the difference matters

The THC figure can be double that of plain flower. A whole one can be much more than an occasional user expects.

## Sensible use

- Take one small draw and wait
- Put it out early rather than finishing it by habit
- Do not mix with alcohol
- Never drive afterwards

## What can be added

Distillate is often injected or brushed on for strength. Live resin and rosin are used where flavour matters as well. Kief is the dusty resin that may coat the paper. The label or product description should say which has been used.

## Comparing strength

A one gram pre-roll at 20% THC holds about 200 mg. The same weight at 40% holds about 400 mg. Not all of it reaches you, but the gap is large. Judge an infused product by milligrams and not by its size, which looks the same as a plain one.

## Why they can burn unevenly

Oil burns more slowly than dry flower. An infused pre-roll may need turning as you light it, and may go out more often. Do not keep drawing hard to keep it alight, as this is an easy way to take more than you meant to.

## Who should skip them

- Anyone new to cannabis
- Anyone returning after a long break
- Anyone who has felt anxious or unwell from strong products before

There is no prize for choosing the strongest item on the shelf.

If you are new to cannabis, start with a plain option instead. You can see potency on every card in [pre-rolls](/shop/pre-rolls).`},{slug:"how-to-store-pre-rolls",title:"How to store pre-rolls so they do not dry out",excerpt:"Keep them sealed, upright and out of the sun.",body:`Ground flower dries faster than whole buds, so pre-rolls need a little care.

## Good habits

- Keep them in the original tube or tin until you need one
- Store upright in a cool, dark place
- Do not leave them in a car
- Use opened packs first

## Signs of age

A very loose, crackly pre-roll has dried out. It will burn quickly and taste harsh.

## Why upright matters

Stored on its end with the filter down, a pre-roll keeps its packing even. Left lying around loose, it can be bent or flattened, which leads to an uneven burn.

## Temperature and humidity

Aim for a cool room with no large swings. Kitchens and bathrooms are the worst places because of heat and steam. A freezer is not a good idea either, since moisture can form when the pre-roll warms up again.

## How long they keep

Unopened in a sealed tube, a pre-roll holds up reasonably well for some weeks or months. After opening, use it sooner. Check any date on the label, and remember that older product usually loses aroma before anything else.

## A quick check before use

- No visible mould or discolouration
- No musty smell
- Paper intact and dry
- Label still identifying the contents

If in doubt, throw it out. Dispose of it where children and animals cannot retrieve it, ideally sealed in its original container.

Keep the labelled container, both so you remember what it is and so it is never mistaken for anything else. Lock it away from children and pets. Restock from the [pre-roll shelf](/shop/pre-rolls) when you need to.`},{slug:"pre-roll-sizes",title:"Half gram, gram and mini: pre-roll sizes",excerpt:"A quick look at common sizes and who they suit.",body:`Sizes vary between producers, but three are common.

## Mini, about 0.35 to 0.5 g

Short sessions and lighter users. Usually sold in packs.

## Half gram

A popular middle ground for one or two people.

## Full gram and above

Better for sharing. It is a lot for one person, especially at high potency.

## Price per gram

## Weight is not the whole story

A small infused pre-roll can carry more THC than a much larger plain one. Always read the potency beside the weight. For a quick estimate, multiply the weight in milligrams by the percentage.

## Burn time

Larger pre-rolls last longer and are usually shared. Smaller ones are over quickly, which helps if you only want a brief session. Paper type, how tightly it is packed and any added oil also change the burn.

## Matching the size to the occasion

- Trying a new variety: the smallest available
- Using alone: mini or half gram, stopping early if you like
- Sharing with other adults: a gram, or individual minis so nobody has to share mouth to mouth

## Leftovers

A part-used pre-roll smells strong and tastes harsher when relit. If you often have leftovers, move down a size. It is cheaper than it looks once you stop throwing half of each one away.

Divide the price by the total weight to compare fairly. Smaller formats often cost a little more per gram because of the extra work and packaging. See sizes on every card under [pre-rolls](/shop/pre-rolls).`},{slug:"pre-roll-or-flower",title:"Pre-roll or loose flower: which is better value?",excerpt:"Convenience against cost, and why many people keep both.",body:`Loose flower usually costs less per gram. Pre-rolls save you the grinder, the papers and the time.

## Flower suits you if

You use cannabis regularly, like to choose your portion and do not mind preparing it.

## Pre-rolls suit you if

You want something occasional, portable and consistent, or you simply do not roll.

## A middle way

## The hidden costs of rolling your own

Loose flower needs papers, filter tips and usually a grinder. These are inexpensive but they add up, and rolling well takes practice. Pre-rolls include all of this in the price.

## Control

With flower you decide the exact amount, can use it in a pipe or dry herb vaporiser and can store the rest sealed. With a pre-roll the portion has been chosen for you.

## Quality

Either can be excellent or ordinary. Because a pre-roll hides the flower inside paper, you rely more on the producer and the label. With flower you can see and smell what you have.

## Try this comparison

- Find a variety sold both ways
- Divide each price by its weight
- Decide what the preparation time is worth to you
- Choose the one you will actually enjoy using

Many shoppers keep flower for home and a pre-roll or two for occasions when convenience matters more than price.

Keep a few pre-rolls for convenience and buy [flower](/shop/flower) when you have time. Both shelves show weight and potency, so you can compare like with like. Start with [pre-rolls](/shop/pre-rolls).`},{slug:"pre-roll-etiquette",title:"Sharing a pre-roll: courtesy and safety",excerpt:"Simple manners that keep a shared moment comfortable for everyone.",body:`Sharing is common, and a little thought helps.

## Courtesy

- Ask before lighting up around others
- Say what it is and how strong it is
- Let people decline without comment

## Safety

Share only with adults of legal age. Use it only where the law allows, which usually means private property. Sharing mouth to mouth can pass on colds and other illnesses, so individual mini pre-rolls are a considerate choice.

## Before anyone lights up

Check that everyone present is of legal age and that smoking is allowed where you are. Rented homes, hotels and public places often have their own rules, even where cannabis itself is legal. Open a window or step outside to a permitted spot.

## Saying how strong it is

Tell people the variety, the potency and whether it is infused. Friends have very different tolerances, and someone who last used cannabis years ago may be surprised by modern strengths.

## Looking after each other

- Never pressure anyone to join in or to take more
- Keep water and snacks nearby
- Notice anyone who goes quiet or looks unwell, and stay with them
- Have emergency numbers to hand

## Ending the evening

Put everything out fully and dispose of ends safely. Return remaining products to their containers and lock them away, especially if children or pets live in or visit the home.

Plan how everyone gets home before you start. No one who has used cannabis should drive. Multipacks are on the [pre-roll shelf](/shop/pre-rolls).`},{slug:"what-goes-into-a-pre-roll",title:"What goes into a pre-roll",excerpt:"Flower, paper and filter, and how to tell what kind of flower was used.",body:`A pre-roll has three parts: ground cannabis, paper and a tip.

## The filling

Many are filled with ground flower from a single variety. Some use a blend. Smaller buds and trimmings from the flowering plant may be used, which can change the character. The label is the best guide.

## The paper

Papers may be hemp, rice or wood pulp, bleached or unbleached.

## The tip

A card or glass tip keeps the end open and your fingers cool.

## From harvest to tube

Flower is dried, cured, ground to an even size and filled into ready-made cones, often by machine with a finishing check by hand. The end is twisted or folded shut and the pre-roll is sealed in a tube or tin with its label.

## Signs of careful making

- Evenly filled from tip to filter, with no soft gaps
- No large stems poking through the paper
- A pleasant smell when the tube is opened
- A label that names the variety and states the batch

## Papers and their effect

Thinner papers add less taste of their own. Unbleached papers are light brown. Neither type makes smoke harmless, whatever the packaging suggests.

## Questions worth asking

Is it made from whole buds or a blend of smaller material? Has anything been added? When was it packaged? Where the answer matters to you and the label does not say, ask us before ordering and we will tell you what we know, including when we do not know.

If you want to know exactly what is in a product, read its description and label, or [contact us](/contact). See the current range under [pre-rolls](/shop/pre-rolls).`}],vapes:[{slug:"cartridges-explained",title:"Cartridges explained: what they are and what you need",excerpt:"A cartridge is only half of the kit. Here is the other half.",body:`A cartridge is a small tank of cannabis oil with a heating element. It screws onto a battery, usually sold separately.

## Before you buy

- Check the connection: many use the common 510 thread
- Check the size: often half a gram or one gram
- Check the oil: distillate, live resin or rosin
- Check the THC figure, which is usually far higher than flower

## Using one

Take a short draw and wait a few minutes before another. Keep it upright when not in use.

## The parts of a cartridge

A typical cartridge has a mouthpiece, a tank that holds the oil, a small heating element and a threaded base that connects to the battery. Oil is drawn towards the element, warmed and turned into vapour. Better hardware tends to leak less and heat more evenly.

## Matching it to a battery

Check the thread or fitting before ordering. Many 510 batteries have a button, while others switch on when you draw. Some let you change the voltage. A lower setting is usually gentler and keeps more flavour.

## How long one lasts

That depends on the size, the length of each draw and how often you use it. A one gram cartridge holds twice what a half gram one does, but it may not be better value if it sits unused for months.

## Looking after it

- Store upright at room temperature
- Cap the mouthpiece when not in use
- Unscrew it gently, without over-tightening when you refit
- Keep the box, which carries the batch and test details

Lock cartridges away. To a child they can look like a toy or a pen.

Browse [cartridges](/shop/cartridges).`},{slug:"cartridge-disposable-or-pod",title:"Cartridge, disposable or pod?",excerpt:"Three vape formats and what each one asks of you.",body:`All three heat oil into vapour. The difference is the hardware.

## Cartridge

Screws onto a reusable battery. Good value if you already own one.

## Disposable

Battery and oil in one unit. Nothing to set up. It is thrown away when empty.

## Pod

A refill that clicks into a matching device. Pods only fit their own system, so check the brand.

## Which to pick

## Cost over time

A disposable has the lowest first cost because nothing else is needed. With a cartridge you buy the battery once and replace only the oil, which usually works out cheaper for regular users. Pod systems sit between the two and tie you to one maker's refills.

## Waste

Disposables contain a battery, metal and plastic that are thrown away together. Where possible, take them to an electronics or battery collection point instead of the household bin.

## Reliability

A disposable can fail with oil still inside, and there is little you can do about it. With a separate battery you can test another cartridge or charger to find the fault.

## A quick decision guide

- Trying vapes for the first time: disposable
- Using them most weeks: cartridge and battery
- Already own a pod device: matching pods
- Unsure about potency: the smallest size in any format

Whichever you pick, the oil inside matters more than the shape of the device, so read the label before the packaging.

For a first try, a disposable is simplest. For regular use, a cartridge and battery create less waste. See [cartridges](/shop/cartridges) and [other vapes](/shop/vapes).`},{slug:"distillate-live-resin-rosin-oils",title:"Distillate, live resin and rosin in vapes",excerpt:"The oil inside matters. These are the three words to know.",body:`Vape labels often name the kind of oil.

## Distillate

A highly refined oil with a high THC figure and little aroma of its own. Flavour is often added.

## Live resin

Made from plants frozen soon after harvest, which keeps more of the original aroma.

## Rosin

Pressed out with heat and pressure, without chemical solvents.

## Choosing

## How distillate is made

Extract is refined by heating it under vacuum so that compounds separate. The result is clear, consistent and high in THC. Much of the original aroma is lost along the way, so flavouring from cannabis or other plants is often added back.

## Why fresh freezing matters

Drying a plant drives off some aroma. Freezing it soon after harvest keeps more of it, which is why live products often taste closer to the variety they came from.

## Solventless methods

Rosin is made by pressing, sometimes after washing the plant with ice water to collect the resin. No chemical solvent is involved, the yield is lower and the price is often higher.

## Reading the box

- The type of oil
- Total THC and CBD
- Whether anything has been added, such as flavouring
- Test information and batch number

Avoid any product that does not say what is inside. Unregulated cartridges have been linked to serious lung injury, so buy only labelled, tested items from licensed sellers.

If flavour matters, look at live resin or rosin. If price matters, distillate is often lower. Potency is printed on each product in [cartridges](/shop/cartridges). Related: [concentrates](/shop/concentrates).`},{slug:"vape-battery-care",title:"Looking after a vape battery safely",excerpt:"Lithium batteries deserve a little care.",body:`Most vape batteries are lithium cells.

## Do

- Charge with the cable or charger made for it
- Charge on a hard surface where you can see it
- Switch it off or cap it when carrying

## Do not

- Leave it charging overnight
- Carry a loose battery with keys or coins
- Use one that is dented, swollen or unusually hot

## Disposal

Used batteries and disposable vapes should not go in household rubbish. Take them to an electronics or battery collection point.

## Recognising a problem

Stop using a battery that swells, leaks, smells of chemicals, gets hot when idle or has a damaged casing. Move it away from anything flammable if it is safe to do so, and take it to a collection point. Do not puncture it or try to repair it.

## Charging well

Use the supplied cable or one with the right rating. A phone fast charger is not always suitable. Unplug when charging is complete, and do not charge on a bed or sofa where heat can build up.

## Keeping contacts clean

Oil and pocket lint on the connection can stop a battery firing. Wipe the threads gently with a dry cotton swab while the battery is off. Never use liquid near the charging port.

## Everyday habits

- Lock the button if the device allows it
- Carry it in its own pocket or case
- Keep it out of hot cars
- Remove the cartridge if storing it for a long time

A few seconds of care protects both the device and your home.

Shop the [vape shelf](/shop/vapes).`},{slug:"clogged-cartridge",title:"Cartridge clogged or leaking? Start here",excerpt:"Common causes and gentle fixes that do not damage the hardware.",body:`Thick oil and temperature changes cause most problems.

## Clogged

- Let the cartridge warm to room temperature
- Run a short, low preheat if your battery has one
- Draw gently: pulling hard pulls oil into the airway

## Leaking

Store it upright and away from heat. Wipe the threads with a dry swab before reconnecting.

## What not to do

Do not push metal objects deep into the mouthpiece, and never heat a cartridge with a flame.

## Why clogs happen

When oil cools it thickens, and a small amount left in the airway can set into a plug. It happens more often with thick oils, cold weather and very long draws that pull more liquid upward than the element can turn into vapour.

## Preventing the next one

- Take short, gentle draws
- Store the cartridge upright
- Avoid leaving it in a cold car or coat
- Do not over-tighten it onto the battery, which can squeeze the seals

## Burnt taste

A burnt taste often means the voltage is too high or the oil is nearly finished. Turn the setting down. If the taste remains, stop using it.

## Flashing light, no vapour

Check that the battery is charged and that the connection is clean. Try the battery with another cartridge if you have one. If the cartridge was faulty on arrival, keep it with its packaging and tell us promptly, following the [returns policy](/returns). Please do not open it, since the contents are concentrated.

If a new product arrives damaged, do not use it. Read our [returns policy](/returns) and tell us. See [cartridges](/shop/cartridges).`},{slug:"vape-potency-and-pacing",title:"Vape potency: why pacing matters",excerpt:"Oils are concentrated, and vapour is easy to overdo.",body:`Vape oil commonly holds many times the THC share of flower. Vapour is also smooth and has little smell, which makes it easy to keep going.

## Pace yourself

- One short draw, then wait at least ten minutes
- Set a limit before you start
- Put the device away once you reach it

## If you feel unwell

Stop, sit somewhere calm, drink water and stay with someone you trust. Seek medical help without delay if symptoms are severe.

## Why vapour can mislead

Vapour cools quickly, smells faint and leaves no burning end to watch. There is no natural signal that you have finished, as there is with something that burns down. Deciding your limit in advance replaces that signal.

## Counting instead of guessing

No two draws are identical, so it is hard to measure a vape dose exactly. Counting short draws is still useful. Start with one, wait, and write down what you noticed.

## Things that increase the effect

- Longer or harder draws
- Higher battery voltage
- Using it soon after another cannabis product
- Alcohol

## Looking after your lungs

Inhaling any aerosol carries risk. Stop and seek medical advice if you have a persistent cough, chest pain or trouble breathing. People who are pregnant, breastfeeding, underage or living with lung or heart conditions should not use these products at all without medical guidance.

Never drive after using cannabis. Potency appears on every card under [vapes](/shop/vapes) and [cartridges](/shop/cartridges). Read our [responsible use](/responsible-use) page.`},{slug:"travelling-with-vapes",title:"Travelling with cannabis vapes: know the limits",excerpt:"Crossing borders with cannabis is usually illegal. Here is what to keep in mind.",body:`Cannabis laws change from place to place, and being legal where you bought it does not make it legal elsewhere.

## Keep in mind

- Carrying cannabis across state or national borders is generally against the law
- Airports and federal property often follow their own rules
- Hotels and rentals may ban vaping of any kind

## At home and nearby

Keep products in their labelled packaging and out of reach while you are in a vehicle.

## Why legality does not travel with you

Cannabis rules are set locally, and some places treat oil and concentrates more strictly than flower. A product bought lawfully in one area can lead to serious penalties a short drive away.

## Flights, ships and buses

Carriers and terminals have their own policies, and some transport routes are governed by national law where cannabis remains illegal. Batteries also have safety rules of their own. Do not assume that a small device will pass unnoticed.

## In a car

Many places require cannabis to be sealed and out of the driver's reach, much like alcohol. Never use it in a moving vehicle, even as a passenger where that is prohibited.

## Before any journey

- Look up the current law at your destination and along the way
- Check the accommodation rules
- Leave products locked at home if in any doubt
- Carry prescribed medicines only with proper documents

The safest choice when travelling is usually to leave cannabis behind.

Check the law before you travel: this article is general information, not legal advice. When you are home, restock from [vapes](/shop/vapes).`},{slug:"choosing-your-first-vape",title:"Choosing your first vape",excerpt:"A short checklist for a calm first purchase.",body:`Keep the first choice simple.

## Checklist

- Pick a format: disposable, or cartridge with a battery
- Choose a type: indica, sativa or hybrid
- Look at potency and choose the lower end
- Pick a small size

## First use

Choose a quiet evening at home with nothing to drive to. Take one short draw and wait. Note how you felt, so next time is easier.

## What you will find on the shelf

Sizes are usually half a gram or one gram, with some disposables larger. Potency is high across most of the range, so choosing a lower figure still means a strong product compared with flower.

## Flavour

Some oils taste of the plant, others are flavoured. If you dislike strong sweet flavours, look for live resin or rosin and read the description.

## Questions before you order

- Does it need a separate battery?
- Is the battery fitting compatible with mine?
- How is it charged?
- What exactly is in the oil?

## After the first week

Think about whether the format suited you. Some people find vapour convenient, others prefer flower or edibles. There is no need to keep buying something because you tried it first. Read [which format suits you](/blog/choosing-a-format) to compare the alternatives, and keep your notes so that the next choice is easier than the first.

## If something seems wrong

Stop using a device that leaks, gets unusually hot, tastes burnt or looks damaged. Do not try to open or repair it. Keep the packaging and your order number, and contact us so that we can look into it.

Browse [vapes](/shop/vapes), filter by [hybrid](/shop?strain=hybrid), or ask us a question through [contact](/contact).`}],edibles:[{slug:"edibles-start-low-go-slow",title:"Edibles: start low and go slow",excerpt:"The most important thing to know before your first edible.",body:`Edibles behave differently from anything inhaled. They pass through digestion first.

## Timing

Effects can take from thirty minutes to two hours to begin, and can last many hours.

## The rule

Take a small serving, then wait. Do not take more because you feel nothing yet. That is the most common mistake.

## Plan the evening

Stay somewhere comfortable, avoid alcohol and do not plan to drive until the next day if you are unsure.

## Why they behave differently

When cannabis is eaten, THC passes through the liver before reaching the rest of the body. This takes time and changes how it is felt. Many people find edibles stronger and much longer lasting than they expected.

## What counts as a small serving

Many regulated markets treat 5 mg or 10 mg of THC as a standard serving. Some people choose half of 5 mg for a first try. The right amount for one person can be far too much for another.

## A first-time plan

- Choose an evening with no commitments the next morning
- Eat a normal meal beforehand
- Take one small measured serving and note the time
- Put the rest of the pack away before you start
- Wait until another day before deciding to take more

## If nothing seems to happen

Waiting longer is the answer, not taking more. A second serving can arrive on top of the first and turn a mild evening into an unpleasant one.

Check servings on each pack in [edibles](/shop/edibles).`},{slug:"milligrams-per-serving",title:"Milligrams, servings and packs",excerpt:"How to read the numbers on an edible so you know what one piece holds.",body:`Edibles are measured in milligrams of THC, not only percentages.

## Two numbers to find

- Per serving: what is in one piece or portion
- Per package: everything in the pack

A pack marked 100 mg with twenty pieces holds 5 mg in each. Laws in many places limit both figures.

## Be careful with baked goods

A brownie or cookie may be more than one serving. Cut it cleanly before you start and put the rest away, sealed and labelled.

## Doing the sum

Divide the total milligrams in the package by the number of pieces or servings. A 100 mg chocolate bar scored into ten squares holds 10 mg per square. Half a square is 5 mg, provided the maker has mixed it evenly.

## Percentages do not help here

A gummy is mostly sugar and gelatin, so its THC percentage by weight is tiny and can look harmless. Milligrams are the figure that matters.

## Other cannabinoids

Labels may also list CBD, CBG or CBN. Count each separately and do not add them into the THC figure when judging strength.

## Keeping track

- Write the time and amount on a note
- Keep one product per occasion
- Do not combine edibles with inhaled products until you know how each affects you

## When the label is unclear

If you cannot tell how much THC is in one piece, do not eat it. Ask the seller to confirm. Homemade and unlabelled edibles are especially risky because nobody can say what a portion holds.

See the [edible shelf](/shop/edibles) and read the label when your order arrives.`},{slug:"gummies-chocolate-and-more",title:"Gummies, chocolate and baked goods compared",excerpt:"Choosing the edible that suits your taste and your routine.",body:`## Gummies and chews

Pre-portioned, easy to count and slow to melt. The usual first choice.

## Chocolates

Often scored into squares. Keep them cool.

## Baked goods

Familiar and filling, but check how many servings one item holds, and the date, as they keep less long.

## Drinks

Measured by bottle or dose cap. Some act a little sooner, but still wait before having more.

## Mints and candy

Small servings that travel well.

## Ingredients and allergies

Edibles are food and may contain gelatin, dairy, nuts, soya, wheat or colouring. Read the ingredient list as you would in a supermarket. Vegan and sugar-reduced options exist, though not in every range.

## How they keep

Gummies and hard sweets usually last longest. Chocolate dislikes heat and can bloom with a pale coating. Baked goods go stale or mouldy soonest, so check the date.

## Choosing by occasion

- You want easy counting: gummies or mints
- You enjoy a treat: chocolate
- You prefer a drink: beverages, measured by the dose cap or bottle
- You like to cook: infused ingredients

## A note on flavour and temptation

A tasty edible invites a second piece. Decide the serving first, take it out and seal the pack away before eating. This single habit prevents most cases of taking too much, and it also keeps the rest safe from anyone who might mistake it for ordinary food.

## Count before you eat

Check the milligrams for one piece as well as for the whole pack. Write the piece size down if the pack does not mark it clearly, and do not guess from how large it looks.

All are under [edibles](/shop/edibles). Keep them locked away: they look like ordinary sweets.`},{slug:"keeping-edibles-away-from-children",title:"Keeping edibles away from children and pets",excerpt:"Edibles look like treats. Treat them like medicine cabinet items.",body:`Accidental eating is a real risk, because a cannabis gummy looks like any other.

## Every time

- Keep products in their original child-resistant packaging
- Lock them away, high up
- Never call them sweets in front of children
- Do not leave a portion on a counter or in a bag

## If someone takes one by accident

Call your local poison control or emergency number straight away. Keep the packaging to show what was taken. Do the same for pets and call a vet.

## Why children are at particular risk

A small body is affected far more strongly by the same amount of THC, and a child will not stop at one piece of something that tastes good. Accidental ingestion can cause extreme sleepiness, unsteadiness and breathing difficulty.

## Setting up safe storage

- Use a lockable box or cabinet
- Keep the key or code away from children
- Store it apart from ordinary snacks
- Check bags and coat pockets, especially when visitors come

## Signs to watch for

Unusual drowsiness, difficulty walking or speaking, vomiting or confusion after possible access are reasons to act immediately. Do not wait to see whether it passes and do not try to make the child sick.

## Talking about it

Explain to older children that some adult items in the home are not food and must not be touched, much as you would with medicines and cleaning products. Tell babysitters and relatives where products are kept, or better, make sure nothing is within reach while they are caring for children.

Read [responsible use](/responsible-use) before buying from [edibles](/shop/edibles).`},{slug:"storing-edibles",title:"Storing edibles so they keep",excerpt:"Temperature, dates and labels.",body:`Edibles are food, so food rules apply.

## Basics

- Check the best-before date
- Keep chocolate and gummies below warm room temperature
- Refrigerate only if the label says so
- Reseal after opening

## Label everything

Never move edibles into unmarked jars or bags. Someone else could eat them without knowing what they are.

## When to throw out

Discard anything with mould, an off smell or a changed texture.

## Room, fridge or freezer

Follow the label first. Many gummies and chocolates are happiest in a cool, dry cupboard. Fresh baked goods may need the fridge. If you freeze something, wrap it well and keep the label attached so it cannot be mistaken for ordinary food.

## Shared fridges

A shared fridge is a risky place. If chilling is necessary, use a sealed, clearly marked and ideally lockable container.

## After opening

- Reseal the original pack
- Note the date you opened it
- Keep hands and utensils clean
- Use opened items before new ones

## Signs it has spoiled

Mould, a sour or stale smell, sticky weeping gummies or a changed colour all mean it should go. Dispose of it so that children and animals cannot get at it, for example sealed and mixed with unappealing household waste. Do not give unwanted edibles to others without telling them exactly what they are.

## Travelling with them

Keep edibles sealed, labelled and out of reach on the way home. Avoid leaving them in a parked car, where heat can melt or spoil them. Do not take cannabis across borders.

Order only what you will use in good time from [edibles](/shop/edibles).`},{slug:"edibles-and-food",title:"Edibles and meals: what changes",excerpt:"An empty or full stomach can change how quickly an edible arrives.",body:`Digestion varies from person to person and from day to day. What you have eaten can change how soon an edible starts to work and how strong it feels.

## What helps

- Try a new product on an ordinary day, after a normal meal
- Keep the serving the same while you learn
- Write down the time you took it

## Avoid

Mixing with alcohol, and stacking a second serving too soon.

## What a meal can change

A heavy meal may delay the start, while an empty stomach may bring it on sooner and more sharply. Rich or fatty foods can also affect how much is absorbed. None of this is precise, which is why a consistent routine helps you learn.

## Keeping a simple record

- Time taken and amount
- What you had eaten
- When you first noticed anything
- How long it lasted

After a few occasions you will have a much better idea of your own pattern than any general chart can give.

## Medicines and health

Cannabis can interact with some prescription and over-the-counter medicines, including those that cause drowsiness or thin the blood. Ask a doctor or pharmacist before combining them. Do not stop or change prescribed medicine on the strength of anything you read on a shop website.

## Alcohol

Alcohol and cannabis together can cause dizziness and nausea and make judgement much worse. Keep them apart.

If you take prescription medicine, are pregnant or breastfeeding, or have a health condition, speak to a medical professional first. The range is under [edibles](/shop/edibles).`},{slug:"cannabis-cooking-ingredients",title:"Cannabis condiments and cooking ingredients",excerpt:"Infused honey, sugar and butter, and why measuring matters.",body:`Infused ingredients let you add a measured serving to food or drink.

## Measure first

Work out the milligrams in a spoonful from the pack total. Use a measuring spoon, not a kitchen one.

## Kitchen safety

- Mix thoroughly, so one portion is not stronger than another
- Label the finished dish clearly
- Keep it apart from other food
- Never serve it to anyone who has not agreed

## Kinds of infused ingredient

Honey, syrup, sugar, butter and oil are the most common. Each carries a total THC figure for the whole container. Fats hold cannabinoids well, so butters and oils are popular in recipes.

## Working out a dose per portion

Suppose a jar holds 100 mg and about twenty teaspoons. Each teaspoon is roughly 5 mg. If you stir two teaspoons into a dish for four people, each portion holds about 2.5 mg, as long as it is evenly mixed and evenly divided.

## Heat

Very high temperatures can reduce potency and spoil flavour. Adding infused ingredients near the end of cooking is often the simplest approach.

## Serving others

- Tell every guest before they eat
- Offer an ordinary version too
- Label the infused dish
- Never leave it where someone might help themselves

Giving someone cannabis without their knowledge is dangerous and is a crime in many places.

## Storing leftovers

Label leftovers with the date, the contents and the amount per portion. Keep them away from ordinary food, and throw them out if you can no longer tell what they are or how old they are.

Remember that effects are delayed. Check what is in stock under [edibles](/shop/edibles).`},{slug:"too-much-edible",title:"Had too much? What to do",excerpt:"Stay calm, stay safe and know when to call for help.",body:`Taking more than planned is uncomfortable. It passes with time, but take it seriously.

## Do

- Stop, and take nothing further
- Sit or lie somewhere quiet
- Sip water
- Ask a sober adult to stay with you

## Do not

Drive, drink alcohol or try to counter it with other substances.

## Get help

Call emergency services for chest pain, trouble breathing, fainting, severe confusion or if a child has taken any. Tell them exactly what was taken.

## What it may feel like

People describe racing thoughts, anxiety, dizziness, nausea, a fast heartbeat or intense sleepiness. These usually ease as the hours pass, but they can be frightening, especially for someone who did not expect them.

## Helping someone else

- Stay calm and speak quietly
- Keep them somewhere safe, away from stairs and roads
- If they are sleepy, lay them on their side and keep checking their breathing
- Do not leave them alone

## Information to give medical staff

The product name, the milligrams per piece, how much was eaten, when, and anything else taken. Bring the package. Honesty helps them treat the person properly, and they are there to help.

## The next day

Feeling tired or slow is common. Do not drive until you are completely clear. Think about what led to it, such as taking more while waiting, and change that one habit. If cannabis has frightened you, there is no need to use it again.

Next time, choose a smaller serving. Read [responsible use](/responsible-use) and check servings on [edibles](/shop/edibles).`}],concentrates:[{slug:"concentrates-explained",title:"Concentrates explained",excerpt:"The strongest shelf in the shop, and the words used on it.",body:`Concentrates are made by separating the resin of the plant from the rest of it. The result is far stronger than flower.

## Who they are for

Experienced adults who know their tolerance. They are not a starting point.

## Common kinds

- Oils and syringes
- Resin and rosin
- Shatter and wax
- Hash and kief

## How they are made

Producers separate resin either mechanically, using sieving, ice water or pressure, or with a solvent that is removed afterwards. Regulated products are tested for potency and, where required, for leftover solvent and other contaminants.

## How strong is strong

Many concentrates contain several times the THC share of flower, and some are far higher still. A tenth of a gram of a product at 80% holds around 80 mg of THC, which is many times a standard edible serving.

## Equipment

Some are added to flower, some are used in special vaporisers and some oils are swallowed. Use each only as its label says. Methods involving open flames carry a risk of burns.

## Before you buy

- Be sure you have experience with cannabis
- Check the potency and the kind of extract
- Buy the smallest amount
- Plan secure storage

Never make solvent extracts at home. Fires and explosions have caused serious injuries and deaths.

## If you take too much

Stop, sit or lie down somewhere safe and ask a sober adult to stay with you. Get emergency help for chest pain, trouble breathing, fainting or severe confusion.

Portions are tiny, often the size of a grain of rice or smaller. See the [concentrate shelf](/shop/concentrates).`},{slug:"shatter-wax-budder",title:"Shatter, wax and budder: texture guide",excerpt:"The names describe texture more than anything else.",body:`Extracts can set in different ways.

## Shatter

Glassy and brittle. It snaps.

## Wax

Soft, opaque and crumbly.

## Budder and badder

Creamy and easy to scoop.

## Sauce and diamonds

Liquid aroma-rich sauce around crystals.

## Why textures differ

Temperature, agitation and the mix of compounds during processing decide whether an extract stays clear or turns opaque and soft. The starting material and aroma content matter as well, so two products with the same name can feel a little different.

## Handling each one

Shatter is easiest to break when cool. Wax and budder lift cleanly with a small metal tool. Sauce is runny, so keep its jar upright. Avoid touching any of them with your fingers, since they are very sticky.

## Changes over time

Shatter can slowly turn cloudy or soft. That alone does not mean it has gone bad, but a strange smell or anything that looks like mould is a reason to discard it.

## Storage

- Keep the lid firmly closed
- Store cool and away from light
- Keep the labelled container
- Lock it away from children and pets

Because a portion is so small, a single gram may last a long time, so buy with that in mind.

## Which texture to start with

No texture is gentler than another. If you have used extracts before, choose the one you can portion most easily and measure with care. If you have not, a lower strength product is a better place to begin.

Texture affects how easy a product is to handle. It does not by itself tell you how strong it is, so read the potency. Browse [concentrates](/shop/concentrates).`},{slug:"live-resin-and-rosin",title:"Live resin and live rosin",excerpt:"Similar names, different methods.",body:`Both words appear on premium labels.

## Live

It means the plant material was frozen soon after harvest, before drying, to hold on to aroma.

## Resin

Extracted with a solvent, which is then removed.

## Rosin

Pressed out with heat and pressure, with no chemical solvent. It usually takes more material and costs more.

## Which to buy

Choose by budget and preference. Either way, buy only labelled products. Never try to make solvent extracts at home: it is dangerous and often illegal.

## What fresh freezing preserves

The aromatic compounds in a plant start to fade as soon as it is cut. Freezing quickly slows that loss, so live products tend to carry a fuller, brighter smell than extracts made from dried material.

## Comparing price

Rosin usually costs more because pressing yields less from the same amount of plant and takes careful work. A higher price reflects method and supply, and is not a measure of how it will suit you.

## Keeping them at their best

Both are sensitive to heat. Many producers suggest keeping the jar cool, and some recommend the fridge. Follow the label. Let a cold jar reach room temperature before opening it to avoid condensation.

## Where else you will see them

- Vape cartridges and pods
- Infused pre-rolls
- Some edibles

Seeing the word live or rosin on these tells you about the extract used. Check the potency too, since the finished product may be far weaker or stronger than the extract alone.

See [concentrates](/shop/concentrates).`},{slug:"hash-and-kief",title:"Hash and kief: the traditional concentrates",excerpt:"Older methods that are still on the shelf.",body:`## Kief

The fine, dusty resin glands that fall from dried flower.

## Hash

Kief or resin pressed, sometimes with gentle heat, into a solid.

## Use

People add small amounts to flower, which raises its strength noticeably. Start with very little.

## Storage

Keep hash wrapped and cool so it does not dry or soften. Keep kief in a small sealed container, away from draughts.

## A long history

People have collected cannabis resin by hand and by sieve for centuries, and many regions developed their own styles. Modern producers often use fine screens or ice water, which give cleaner and more consistent results than older methods.

## Telling quality apart

Good hash usually has a clear, rich aroma and becomes pliable with the warmth of your hand. Kief should look like fine sand or powder without bits of leaf. A very green colour suggests more plant material mixed in.

## Potency

Both are considerably stronger than typical flower, though usually below the most refined extracts. Check the figure on the label rather than guessing from the colour.

## Using them with care

- Add a very small amount at first
- Count it in your total for the occasion
- Keep tools and containers for cannabis only
- Store out of reach

People often underestimate how much a pinch adds. Treat it as a strong product, not a garnish.

## Buying it

Buy labelled products with a stated weight, potency and batch number. Home-made or unlabelled hash gives you no way to know its strength or what else it may contain.

Find both under [concentrates](/shop/concentrates), and compare with [infused pre-rolls](/blog/infused-pre-rolls).`},{slug:"syringes-and-oils",title:"Oils and syringes: measuring carefully",excerpt:"A syringe makes measuring easier, if you read the markings.",body:`Cannabis oil is often sold in a syringe.

## Read the barrel

Markings usually show millilitres or grams. Work out what one mark holds in milligrams from the pack total.

## Check the purpose

Some oils are made to be swallowed, others are meant to be heated. Use a product only the way its label says.

## Handle cleanly

Cap it after each use and keep it upright in a cool place.

## Types of oil

Some oils are diluted in a carrier such as a food grade fat and are intended to be swallowed. Others are thick distillate meant for heating or adding to flower. The two are not interchangeable, so read the label before doing anything.

## A measuring example

A 1 ml syringe containing 500 mg and marked in tenths holds about 50 mg per mark. That is a large serving for many people. Check whether your syringe's markings are what you think they are before pressing the plunger.

## Good technique

- Press slowly on to a spoon, never guess from the bottle
- Dispense before you sit down to eat or drink, in good light
- Put the cap back immediately
- Write down the amount and time

## Never inject

Despite the shape of the container, these syringes are only measuring tools. Nothing from them should ever be injected. Store them where children cannot mistake them for medicine or a toy.

If an oil is swallowed, treat it like an edible: it takes time. Shop [concentrates](/shop/concentrates).`},{slug:"topicals-explained",title:"Topicals: cannabis products for the skin",excerpt:"Balms, lotions and patches, and how they differ from each other.",body:`Topicals are applied to the skin.

## Kinds

- Balms: thick and waxy
- Lotions: lighter and spreadable
- Oils: easy for larger areas
- Transdermal patches: designed to pass compounds through the skin over time

## Important

A patch is not the same as a lotion. Transdermal products can affect the whole body, so follow the label exactly.

## How they differ from other products

Most creams and balms are intended to act on the area where they are applied and are not expected to cause intoxication. Transdermal products are designed differently and can deliver cannabinoids into the body, so treat them with the same care as other cannabis items.

## Reading the label

- Total THC and CBD in the whole container
- Whether it is a transdermal product
- Full ingredient list
- Directions and warnings

## Patch testing

Put a small amount on the inside of your forearm and wait a day. Stop if you see redness, itching or swelling. Wash your hands after applying any topical so that you do not transfer it to your eyes or to food.

## Realistic expectations

You will see many claims about topicals elsewhere. We do not make them. If you have pain, a rash or another symptom, a doctor or pharmacist can find the cause and advise you properly.

## Storage

Close the lid after each use and keep topicals somewhere cool, away from sunlight. Store them out of reach of children and pets, and check the date before using an older tub.

Test a small area first, avoid broken skin and eyes, and ask a medical professional about any skin or health condition. See [topicals](/shop/topicals).`},{slug:"transdermal-patches",title:"Using a transdermal patch correctly",excerpt:"Where to place it, what to read and what to avoid.",body:`A transdermal patch releases its contents slowly.

## Using one

- Read the pack for strength and wear time
- Apply to clean, dry, unbroken skin
- Use one at a time unless the label says otherwise
- Do not cut it unless the maker says you can

## Afterwards

Fold the used patch with the sticky side in and throw it where children and pets cannot reach it. It may still hold cannabis.

## Choosing a site

Makers often suggest areas with thinner skin and little hair, such as the inner wrist or the upper arm, but follow the pack. Avoid cuts, rashes, sunburn and areas that rub against tight clothing. Change the spot each time.

## Timing

A patch releases slowly, so it can take a while to notice anything and the effect may continue after you remove it. Do not add a second patch because the first seems quiet.

## Heat

Hot baths, saunas, heating pads and strong sun can speed up release from some patches. Keep the area away from direct heat unless the maker says it is safe.

## When to remove it early

- Skin irritation at the site
- Feeling dizzy, unwell or more affected than you wish
- A patch that has lifted and could stick to someone else

Remove it, wash the area with soap and water and seek medical help if symptoms are worrying. Check that no patch can transfer to a child during cuddles.

Because effects build slowly, do not drive until you know how it affects you. Patches are listed with [topicals](/shop/topicals).`},{slug:"lotion-or-balm",title:"Lotion or balm: picking a topical",excerpt:"Choose by texture, ingredients and where you plan to use it.",body:`## Balm

Stays where you put it. Good for small areas.

## Lotion

Absorbs more quickly and feels lighter. Better for larger areas.

## Read the ingredients

Topicals are cosmetics as well as cannabis products. Check for fragrances, nut oils or anything your skin dislikes.

## What gives each its texture

Balms are mostly oils and waxes with little or no water, so they feel rich and stay put. Lotions contain water and spread thinly. That water also means a lotion may have a shorter life once opened.

## Fragrance and additives

Menthol, camphor and essential oils are common. They create a cooling or warming feel and a scent, and they are also frequent causes of irritation for sensitive skin.

## Using them

- Apply to clean, dry, unbroken skin
- Use a small amount first
- Keep away from eyes, mouth and other sensitive areas
- Wash your hands afterwards

## Storage and waste

Close the lid firmly, keep the tub cool and use a clean finger or spatula to avoid contaminating it. Discard anything that separates badly, smells rancid or has passed its date. Even empty containers should be kept away from children and pets.

## A simple way to choose

Pick balm if you want something that stays on one small spot and travels without spilling. Pick lotion if you want to cover a wider area and dislike a greasy feel. If you are unsure, buy the smaller size first and patch test it.

We make no medical claims for any topical. If you have a health concern, see a professional. Keep the pack labelled and away from children. Browse [topicals](/shop/topicals).`}],strains:[{slug:"shopping-indica",title:"Shopping the indica shelf",excerpt:"How people use the indica label when browsing, and what to check beyond it.",body:`Indica is one of the most searched words on a cannabis menu. Many people reach for it for quiet evenings, though experiences differ.

## Look past the label

- THC and CBD figures
- Format and size
- The producer and description

## Compare formats

Indica-labelled products come as flower, pre-rolls, vapes and more. Try one format at a time so you know what made the difference.

## Narrowing a long list

Start with the format you want, then add the indica filter, then a potency range that you are comfortable with. Sorting by price afterwards makes comparison quick.

## Reading descriptions

Producers often describe aroma as earthy, sweet or fruity, and names may hint at it. These clues are worth more for predicting enjoyment than the type label alone.

## Keeping expectations fair

- Indica is not a measure of strength
- It does not guarantee sleepiness or calm
- Two indica products can feel quite different
- Your own amount and setting matter a great deal

## If it did not suit you

Look at what else differed. Was the potency much higher than usual, or the format new? Changing one thing at a time tells you which it was. If you have trouble sleeping or feel you need cannabis to rest, speak to a doctor, who can look for the cause and suggest options that have good evidence behind them.

## Plan the occasion

Choose a time when you have no driving, work or caring duties afterwards. Begin with a small amount and wait long enough to judge it before you consider any more.

[Shop indica products](/shop?strain=indica) or read [what the types mean](/blog/indica-sativa-hybrid-explained).`},{slug:"shopping-sativa",title:"Shopping the sativa shelf",excerpt:"Browsing sativa-labelled products with realistic expectations.",body:`Sativa labels are often chosen for daytime occasions, but the word is a guide rather than a guarantee.

## A careful approach

- Begin with a modest potency
- Try a small size
- Use it on a day with no driving and no deadlines

## Keep notes

Write down the name, producer and figures. Patterns in your own notes are more useful than any label.

## Filtering well

Choose your category, select sativa and set a modest minimum or none at all. Higher potency is not the same as more energy, and very strong products can make some people anxious whatever the label says.

## Daytime caution

Cannabis of any type can affect attention, memory and coordination. Do not use it before work, study, caring for children, driving or operating machinery.

## What to record

- Name, producer and batch figures
- Amount used and time of day
- How you felt after one hour and after three
- Whether you would buy it again

## Comparing fairly

If you want to see whether type matters to you, compare a sativa and a hybrid of similar potency in the same format. Keep the setting alike. Over a few tries a pattern may appear, or you may find that producer and aroma predict your preference better than the type does. Either result is useful.

## Start small

Take a small amount and wait before having more. If you feel uneasy, stop, move somewhere calm and quiet, and ask someone you trust to stay with you.

[Shop sativa products](/shop?strain=sativa), or compare with [hybrid](/shop?strain=hybrid).`},{slug:"shopping-hybrid",title:"Hybrids: the biggest shelf of all",excerpt:"Why so much is labelled hybrid, and how to narrow it down.",body:`Most modern varieties are crosses, so hybrid covers a very wide range.

## Narrow it down

- Filter by category first
- Then set a potency range
- Then pick by brand or aroma

## Lean matters less than you think

You may see sativa-leaning or indica-leaning hybrids. Treat these as hints.

## Why crosses are so common

Growers combine parent plants to gain a particular aroma, a stronger yield or better resistance to disease. After many generations of this, most varieties carry something from both sides.

## Looking at the parents

Some descriptions name the parent varieties. If you already enjoyed one of them, the cross may be worth trying, though there is no certainty that it will resemble either.

## A practical shortlist method

- Pick three products in your chosen format
- Keep their potency close
- Compare price per gram
- Read each description for aroma
- Buy one, not all three

## Building a favourite list

Note the ones you would buy again with their producer. Stock changes and batches vary, so keeping two or three favourites means you are never stuck when one is unavailable. The brand filter is a quick way to find related items from a producer you have come to trust.

## Check the listing

Some products do not state a type. They will not appear under the hybrid filter, so browse the whole category too if your shortlist looks thin.

[Shop hybrid products](/shop?strain=hybrid) and use the filters to shorten the list.`},{slug:"strain-names",title:"What a strain name does and does not tell you",excerpt:"Names are memorable, but growers and harvests vary.",body:`Strain names are creative and easy to remember. They are not a strict standard.

## Why two jars differ

Different growers, conditions, harvest times and storage all change the result.

## Use names wisely

- Note the producer alongside the name
- Check this batch's figures
- Expect some variation

## Where names come from

Breeders name varieties after aroma, appearance, parent plants, places or simply a memorable phrase. No single register controls their use, so unrelated plants can carry similar names and the same genetics can be sold under more than one.

## Names that look alike

Watch for small differences such as an added word or number. They may indicate a different cross altogether. Read the full product name before assuming it is the one you know.

## Better clues than the name

- The producer
- The potency of this batch
- The aroma description
- The harvest or packaging date
- The test details

## When you find a good one

Write down more than the name: include the producer, the format and the figures. Next time you can look for the closest match, even if the exact item has sold out. Treat the name as the title on the cover, helpful for finding it again, but not a description of everything inside.

## Names and effects

A playful or familiar name says nothing certain about how a product will feel. Choose a modest amount the first time, even when the name matches something you have had before.

If you liked a product, search its name on the [menu](/shop), then check the label again when it arrives.`},{slug:"comparing-brands",title:"Comparing brands fairly",excerpt:"Look at like for like: format, weight and potency.",body:`A fair comparison holds most things equal.

## Compare

- Same format
- Same or similar weight
- Similar potency
- Price per gram or per serving

## Beyond numbers

Packaging that seals well, clear labelling and consistency over time are worth paying for.

## What a good label shows

Clear weight or serving count, potency, ingredients, batch number, dates and warnings. A producer that makes these easy to find is making your choice easier.

## Consistency over time

One purchase tells you little. If a brand's products are similar from visit to visit in aroma, texture and figures, that reliability has value, particularly for edibles and oils where predictable amounts matter.

## Range

Some producers focus on one format and others offer flower, pre-rolls, vapes and more. Liking one product does not guarantee you will like the whole range, so try new formats cautiously.

## A fair scorecard

- Was it as described?
- Did the packaging arrive sealed and intact?
- Was the quality worth the price per unit?
- Would you buy it again?

Score each purchase the same way. After a few, your list will tell you which names have earned your trust, which is better than following advertising or the highest number on the shelf.

## Change one thing at a time

When you try a new producer, keep the format and potency close to what you know. You will then have a much better idea of what made the difference.

Use the brand filter on the [shop](/shop) to see one producer's range at once, then compare across [flower](/shop/flower) or [cartridges](/shop/cartridges).`},{slug:"price-per-gram",title:"Working out price per gram",excerpt:"A quick sum that makes value easy to see.",body:`Divide the price by the number of grams. That is the price per gram.

## For other formats

- Pre-roll packs: use the total weight
- Edibles: divide by total milligrams
- Cartridges: divide by the oil weight

## Value is not only price

A large pack that dries out before you finish it is not a saving. Buy what you will use.

## Worked examples

A 3.5 g pack at 280 costs 80 per gram. A 7 g pack at 490 costs 70 per gram, so the larger pack is cheaper per gram, provided you use it while fresh. A pack of five half gram pre-rolls at 250 holds 2.5 g and costs 100 per gram.

## Taking potency into account

You can also compare price per milligram of THC. Multiply the weight in milligrams by the percentage to get the THC content, then divide the price by it. This is useful, but it should not push you towards products stronger than you want.

## Discounts

Work from the price after any discount. Only one discount applies to each order here, and the total is shown before you confirm.

## Things the sum cannot tell you

- Freshness
- Aroma and enjoyment
- How consistent the producer is
- Whether you will finish it

Use price per gram to rule out poor deals, then choose among the good ones by what you actually like.

## Compare like with like

Flower, pre-rolls and extracts differ a great deal in preparation and strength. Use the figure to compare products within one format, not to decide between formats.

Sort by price on the [shop](/shop) and check our [discount rules](/blog/how-our-discounts-work).`},{slug:"using-shop-filters",title:"Find it faster: using the shop filters",excerpt:"Category, type, brand, potency and price in a few taps.",body:`A large menu is easier with filters.

## You can narrow by

- Category, from [flower](/shop/flower) to [topicals](/shop/topicals)
- Indica, sativa or hybrid
- Brand
- Minimum THC
- Price range

## Tips

Start broad and add one filter at a time. The address in your browser keeps your choices, so you can save or share it.

## Each filter in turn

Category decides the format. Type separates indica, sativa and hybrid where the product states it, and some products state none. Brand shows one producer. Minimum THC hides weaker items. Price sets a floor and ceiling.

## When a filter hides too much

If you see very few results, remove one filter. Missing information can also exclude a product: an item without a listed potency will not appear when you set a THC minimum.

## Searching

The search box looks at names, brands and descriptions. Try a single distinctive word rather than a full name.

## Sorting

- Newest shows recent additions
- Price low to high helps with a budget
- Price high to low shows premium items first

## Saving a search

Because your choices are part of the page address, you can bookmark a view or send it to another adult. The [product directory](/directory) is another way in, listing everything by category on one page.

## Effects

Where a product lists effects, you can filter by them too. Treat these as general descriptions, since people respond differently, and check the potency before you choose.

[Open the shop](/shop). If you cannot find something, [tell us](/contact).`},{slug:"choosing-a-format",title:"Which format suits you?",excerpt:"A side-by-side look at flower, pre-rolls, vapes, edibles and more.",body:`## Flower

Flexible and familiar. Needs preparation.

## Pre-rolls

Ready to use.

## Vapes and cartridges

Compact, with little smell, and often strong.

## Edibles

No inhaling, but slow to start and long to finish.

## Concentrates

For experienced adults.

## Topicals

Applied to the skin.

## Questions that settle it

How soon do you want to notice it, and for how long? Do you mind smoke or smell? How precisely do you need to measure? How much experience do you have?

## Speed and duration

Inhaled formats are usually noticed within minutes and fade over a few hours. Swallowed formats are slow to begin and can last much of a day. This difference matters more than any other when planning.

## Effort and equipment

- Flower needs preparation and tools
- Pre-rolls need only a light
- Cartridges need a charged battery
- Edibles need nothing but patience
- Topicals are simply applied

## Measuring

Edibles with clear milligrams are the easiest to count. Smoke and vapour are harder to measure, so go by small steps.

Whatever you choose, begin with a little, choose a safe setting and do not mix formats on your first tries.

## Think about storage

Every format needs a safe place. Edibles look like ordinary food, so lock them away with particular care. Keep every product in its labelled container so that nobody mistakes one thing for another. Plan where it will be kept before the order arrives.

Explore [flower](/shop/flower), [pre-rolls](/shop/pre-rolls), [vapes](/shop/vapes), [edibles](/shop/edibles), [concentrates](/shop/concentrates) and [topicals](/shop/topicals).`}],guides:[{slug:"ordering-online-step-by-step",title:"Ordering online, step by step",excerpt:"From browsing to receiving your order, with no account needed.",body:`## 1. Browse

Use the [menu](/shop), filters and search.

## 2. Fill your cart

Add products and check the quantities.

## 3. Check out

Give your name, phone, email and choose delivery or pickup.

## 4. Confirmation

We contact you to confirm the order.

## 5. Pay and send proof

Send the total with the option you chose and upload a screenshot on your order page. Bring valid photo ID: you must be of legal age.

## Before you begin

Have your phone to hand, know whether you want delivery or pickup and make sure an adult with valid ID will be there to receive the order.

## Checking your cart

Look at each line, the quantity and the total. Stock is checked again when you submit, so very popular items can sell out while you browse. If that happens you will be told which one.

## Discounts

Enter a code if you have one. The best single discount you qualify for is applied, and delivery fees are not reduced.

## After you order

- Keep your order number
- Watch for our confirmation
- Check the email, including the spam folder
- Contact us quickly if anything needs changing

## If something goes wrong

A form error is shown beside the field to correct. If the page fails to load, wait a moment before trying again, and check your email so that you do not place the same order twice.

## No account needed

You order as a guest, so there is no password to create or remember. Check your email address and phone number carefully, because we use them to confirm your order.

More detail is on [how to order](/how-to-order) and [delivery and pickup](/delivery).`},{slug:"what-to-bring-to-pickup",title:"What to bring when you collect or receive",excerpt:"A short checklist so the handover is quick.",body:`## Bring

- A valid government photo ID
- Your order number
- Your payment reference

## Expect

The person who ordered should be the person who receives. An order cannot be handed to anyone under the legal age or to someone who appears intoxicated.

## Check before you leave

Count the items, look at the labels and make sure seals are unbroken. Tell us at once about anything wrong.

## Acceptable ID

Bring a current, government-issued photo ID that shows your date of birth, such as a passport or driving licence. Photocopies and photos on a phone are not accepted. Expired documents may be refused.

## Payment

Pay online with the option chosen at checkout and upload your proof before you travel. If you are unsure, ask us first.

## At the handover

- Give your order number and name
- Show your ID
- Check the items against the order
- Look at seals and labels
- Keep the receipt

## Getting home

Keep everything sealed and out of reach of the driver, ideally in the boot. Do not open or use anything in the car, on the street or near the premises. At home, move products straight to secure storage, especially if children or pets live there. The packaging is designed to be kept, so do not throw it away until the product is finished.

## Running late

If you cannot collect when arranged, contact us with your order number. Please do not send someone else in your place without speaking to us first.

See [delivery and pickup](/delivery) and [returns](/returns).`},{slug:"reading-a-product-label",title:"Reading a cannabis product label",excerpt:"The fields worth a second look before you use anything.",body:`Labels carry the facts. Read them before opening.

## Look for

- Product name and producer
- Net weight or number of servings
- THC and CBD amounts
- Batch number and dates
- Test information
- Warnings and ingredients

## Why batch numbers matter

If there is a recall or a complaint, the batch identifies exactly what you bought. Keep the pack until you have finished it.

## The numbers

THC and CBD may be shown as percentages for flower and extracts, or milligrams for edibles and oils. Some labels show both per serving and per package.

## The dates

A harvest date tells you when the plant was cut, a packaging date when it was sealed and a use-by or best-before date how long the maker expects it to be at its best.

## Test information

Regulated products are usually tested for potency and contaminants. A code or web address may lead to the laboratory report for the batch.

## Warnings

- Age restriction
- Do not drive or operate machinery
- Keep out of reach of children
- Possible allergens
- Advice for pregnancy and breastfeeding

If any part of a label is missing, damaged or does not match what you ordered, do not use the item. Contact us with your order number and a clear photo.

## Keep a record

A quick photo of the label gives you the name, producer and figures for next time. It also helps if you later need to ask us about that batch.

Product pages give an overview. The label on the item you receive is the authority. Browse the [menu](/shop).`},{slug:"cannabis-and-driving",title:"Cannabis and driving do not mix",excerpt:"Plan your ride before you use anything.",body:`Cannabis can affect reaction time, judgement and coordination. Driving under its influence is illegal and dangerous.

## Plan ahead

- Use it at home when you have nowhere to be
- Arrange a sober driver, taxi or public transport
- Allow extra time after edibles, which last longer

## No shortcuts

Coffee, food, fresh air or a shower do not make you safe to drive.

## How it affects driving

Cannabis can slow reactions, narrow attention and make distance and speed harder to judge. People often feel more capable than they are. Combining it with alcohol makes the impairment considerably worse.

## How long to wait

There is no single safe waiting time. It depends on the product, amount and person. Edibles can affect you well into the following day. If you have any doubt, do not drive.

## The law

Driving while impaired is an offence, and some places set legal limits for THC in the body that can be exceeded even after you feel normal. Penalties may include losing your licence.

## Planning that works

- Decide on transport before you use anything
- Keep a taxi number saved
- Offer guests a place to stay
- Do not get into a car with an impaired driver

A plan made beforehand is far easier to follow than a decision made afterwards.

## Passengers and storage

Carry your order home sealed and out of the driver's reach. Do not use cannabis in a vehicle, even as a passenger, and never open a product while travelling.

This applies to bikes and machinery too. Read [responsible use](/responsible-use) and keep it in mind whenever you [order](/shop).`},{slug:"tolerance-breaks",title:"Tolerance, breaks and starting again",excerpt:"Why the same amount can feel different after time away.",body:`With regular use, many people notice the same amount feels weaker. After a break it can feel much stronger again.

## When coming back

- Start with far less than before
- Choose lower potency
- Wait before taking more

## Keep an honest eye

If cannabis starts to get in the way of work, sleep, money or people you care about, or stopping feels hard, speak to a doctor or a local support service. Asking is a sensible step.

## Why tolerance develops

With frequent exposure to THC, the body responds less to the same amount. Time away allows that response to return, which is why an old habitual amount can suddenly feel overwhelming.

## Planning a break

Some people set a number of days, put products out of sight and tell a friend. Trouble sleeping, irritability, vivid dreams and reduced appetite are commonly reported for a while when regular users stop. See a doctor if symptoms are severe or do not pass.

## Questions to ask yourself

- Am I using more than I meant to?
- Is it affecting work, study or relationships?
- Have I tried to cut down and found it hard?
- Am I using it to get through ordinary days?

## Getting help

A yes to any of these is a good reason to talk to a doctor or a local support service. Cannabis use disorder is real and treatable, and asking early makes it easier.

Lower-potency options can be found with the filters on the [menu](/shop).`},{slug:"how-our-discounts-work",title:"How discounts work at checkout",excerpt:"One discount per order, always the best one you qualify for.",body:`We apply one discount to each order: whichever is worth the most to you.

## The offers

- Seasonal offers, taken off automatically while they run
- A code for people on the waiting list
- A returning customer discount once completed orders reach the qualifying total

Delivery fees are not discounted. Current figures and end dates are in the [terms](/terms), and the total is shown before you place the order.

## A worked example

Suppose your products come to 1,000 and you qualify for a 30% seasonal offer and a 10% code. Only the 30% applies, taking 300 off. The code is not lost: you can use it on a later order when it is the better choice.

## Returning customers

Past spending is counted from completed orders that used the same email address and phone number. Cancelled orders and orders still in progress do not count. Use the same details each time so that your history is matched.

## What is not discounted

Delivery fees. Discounts are calculated on products only.

## Checking before you order

- Look at the order summary
- Confirm which discount is named
- Check the amount taken off
- Review the total you will pay

Seasonal offers end on the stated date. If something looks wrong in your total, contact us before the order is handed over.

## If an offer changes

Offers can start or end, so check the total at checkout each time you order and do not rely on an earlier one. The figure shown before you place the order is the one to check.

Join from the [home page](/) or start on the [menu](/shop).`},{slug:"a-responsible-first-visit",title:"A first-timer's checklist",excerpt:"Seven simple points for a calm start.",body:`## Where to begin

- Confirm cannabis is legal for you where you are
- Ask a doctor first if you take medicine or have a health condition
- Do not use it if pregnant or breastfeeding
- Choose a low-potency product
- Try it at home with someone you trust
- Avoid alcohol
- Do not drive

## Before you browse

Think about why you are interested and what you expect. Cannabis is not right for everyone, and it is perfectly reasonable to decide against it after reading.

## Who should not use it

Anyone under the legal age, anyone pregnant or breastfeeding, and people with a personal or family history of psychosis should avoid it. Those with heart conditions or on regular medicine should speak to a doctor first.

## Setting up the first time

- A free evening and a familiar place
- A trusted, sober adult nearby
- Food and water
- Your phone charged
- No plans to leave home

## Afterwards

Put everything back in locked storage and note what you took and how it felt. If the experience was unpleasant, you do not need to try again. If it was fine, there is still no reason to increase quickly. Small, occasional and deliberate is the sensible pattern.

## Ask before you buy

If something on a label or product page is unclear, contact us first. We can help you read the details, but we cannot give medical advice.

Read about [indica, sativa and hybrid](/blog/indica-sativa-hybrid-explained) and [THC and CBD figures](/blog/reading-thc-and-cbd-percentages), then browse [flower](/shop/flower) or [edibles](/shop/edibles).`},{slug:"scams-and-official-orders",title:"Staying safe from scams when ordering",excerpt:"How to tell that an order or message is really from us.",body:`Fraudsters sometimes copy shops.

## Our habits

- You pay only to the details shown on our checkout or your order page
- We do not ask for passwords or card PINs
- Orders are confirmed against the details you gave

## Be wary of

Requests for gift cards, crypto or bank transfers in advance, pressure to act at once and unfamiliar web addresses.

## How fraud usually looks

A message that creates urgency, asks for money in advance or sends you to a slightly misspelled address. Fake social media accounts may copy a shop's logo and offer prices that are too good to be true.

## Check before you act

- Type the website address yourself instead of following links
- Compare the sender's address carefully
- Do not send photos of ID or payment cards in chat
- Call or email us using the details on this site

## If you have already paid someone

Contact your bank or payment provider at once, keep every message and report it to the police or your consumer protection body. There is no shame in being caught, since these approaches are designed to be convincing.

## Protecting your details

Share only what an order needs. We ask for name, phone, email and, for delivery, an address. Anything more is a reason to stop and check that you are dealing with us.

## Warn others

If you come across a page or account pretending to be us, please tell us. Send the address or a screenshot, without sharing any personal or payment details.

If a message looks wrong, do not reply. Use the details on our [contact](/contact) page. Read the [privacy policy](/privacy) to see what we keep.`}]},e=Object.keys(d).flatMap(a=>d[a].map(d=>({...d,body:function(a,d){let e=a.split("\n\n");for(let[f,g]of b)if(!(g===d||a.includes(`](${g})`)))for(let a=0;a<e.length;a++){if(e[a].startsWith("## "))continue;let b=e[a].split(RegExp(c,"g")),d=b.findIndex((a,b)=>b%2==0&&f.test(a));if(-1!==d){b[d]=b[d].replace(f,a=>`[${a}](${g})`),e[a]=b.join("");break}}return e.join("\n\n")}(d.body,`/blog/${d.slug}`),topic:a,minutes:Math.max(1,Math.round(d.body.split(/\s+/).length/200))})));a.s(["f",0,e],33252)},56243,a=>{var b=a.i(19249);let{name:c,email:d,minimumAge:e,offers:f}=b.f,g="31 December 2026",h=`$${(f.loyalty.minSpend/100).toLocaleString("en-US")}`,i=`$${(b.f.minimumOrder/100).toLocaleString("en-US")}`,j={"how-to-order":{title:"How to order",summary:"Order online in a few minutes and pay online with the option you choose.",updated:g,body:`## Before you start

You must be ${e} or older. No account is needed.

## Choose your products

Browse the [shop](/shop) by category, search by name or use the filters. Open a product to see its details, then add it to your cart.

The minimum order is ${i} in items, counted after any discount. Delivery fees do not count towards it.

## Check out

Enter your name, phone number and email, and choose delivery or pickup. Delivery needs an address. If you have a discount code, enter it here.

## Confirmation

You receive an order number and an email. We contact you to confirm the details before the order goes out.

## Payment

Choose a payment option at checkout, send the total and upload a screenshot of the payment on your order page. We accept the order once we have checked it. Have your photo ID ready.

Questions? See the [FAQ](/faq) or [contact us](/contact).`},delivery:{title:"Delivery and pickup",summary:"How your order reaches you, and what happens at the door or counter.",updated:g,draft:!0,body:`## Choosing

Select delivery or pickup at checkout. Any delivery fee is shown before you place the order.

## Delivery

- Delivery is made only to places where it is lawful
- The recipient must be ${e} or older and show valid photo ID
- We do not leave orders unattended
- If nobody suitable is available, the order is returned and we contact you

## Pickup

Wait for our confirmation before you travel. Bring your order number and photo ID.

## Delays

If something will be late or unavailable, we contact you. You can cancel an order before it has been handed over.

Delivery areas and times are still to be confirmed.`},returns:{title:"Returns and refunds",summary:"What to do if something is wrong with your order.",updated:g,draft:!0,legal:!0,body:`## Check on arrival

Please check your items and seals when you receive them.

## When we will help

- The item is damaged or faulty
- You received the wrong item
- An item is missing
- The product is subject to a recall

Tell us within 48 hours at ${d}, with your order number and a photo. Keep the product and its packaging.

## What we offer

After checking, a replacement or a refund of what you paid for the item.

## What we cannot accept

For safety and legal reasons, opened products and change-of-mind returns cannot be accepted unless the law requires it.

Your statutory rights are not affected.`},privacy:{title:"Privacy policy",summary:"What we collect, why, and your choices.",updated:g,draft:!0,legal:!0,body:`## Who we are

${c} runs this website under licence number ${b.f.licence}. Contact us about privacy at ${d}.

## What we collect

- Orders: your name, phone number, email, delivery address if you choose delivery, any note, and what you ordered
- Waiting list: your email and, if you give it, your name
- Reviews: your rating, comment and the name you choose to show, which are public once approved. Anyone can write one. We email you an invitation to review a completed order
- Technical data needed to run and protect the site, such as your IP address for limiting abuse

## Why we use it

To fulfil and confirm your orders, to meet legal and record keeping duties, to work out the returning customer discount, to prevent fraud and, only if you asked, to send news and offers.

## Payments

No payment card details are collected on this website. When you pay online, we store the screenshot and reference you upload so we can confirm your payment.

## Sharing

We do not sell your data. We share it only with providers who help us run the service, such as hosting, email and live chat, or where the law requires. Live chat is provided by Smartsupp, which receives what you type in the chat and technical data about your visit.

## How long we keep it

As long as needed for the purpose above and any legal retention period.

## Your rights

You may ask to see, correct or delete your data, or to leave the waiting list. Email ${d}. You may also complain to your data protection or consumer authority.

See our [cookie policy](/cookies).`},terms:{title:"Terms of sale",summary:"The rules that apply when you use this site and place an order.",updated:g,draft:!0,legal:!0,body:`## Who you are buying from

${c}, licence number ${b.f.licence}. Contact us at ${d}.

## Eligibility

You must be ${e} or older and legally able to buy cannabis where you are. We may ask for photo ID and refuse any order.

## Orders

An order is a request. It is accepted when we confirm it. Stock and prices are checked when you order. Product images are illustrative and the label on the item you receive applies.

## Prices and payment

Prices are shown in US dollars. Payment is made online with the option chosen at checkout. An order is accepted only after we have confirmed the payment.

## Discounts

One discount applies per order, the one worth most to you. Delivery fees are not discounted.

The minimum order is ${i} in items, counted after the discount.

- ${f.holiday.name}: ${f.holiday.percent}% off until ${f.holiday.endLabel}
- Waiting list code ${f.waitlist.code}: ${f.waitlist.percent}% off
- Returning customers: ${f.loyalty.percent}% off once completed orders using the same email and phone total ${h} or more

## Cancellations and returns

See [returns and refunds](/returns).

## Acceptable use

Do not misuse the site, attempt to access other people's data, or buy for anyone underage or for resale.

## Liability

Nothing here limits any right or liability that cannot be limited by law.

## Law

The governing law is that of the place where the business is licensed. This is to be confirmed.

## Photo credits

- [Pre-rolls](https://commons.wikimedia.org/wiki/File:CBD_Pre-Rolled_Joints.jpg) by elsaolofsson, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), cropped
- [Vape pen](https://commons.wikimedia.org/wiki/File:Vaporizer_Pen_%2825561900476%29.jpg) by Lindsay Fox, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), cropped
- [Buds](https://commons.wikimedia.org/wiki/File:White_Tahoe_Cookie.jpg) by Beeblebrox, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), cropped
- [Jars](https://commons.wikimedia.org/wiki/File:Cannabis_Dispensary_flower.jpg) by Cannabis Tours, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), cropped
- [Flower](https://commons.wikimedia.org/wiki/File:Cannabis_Nug.jpg) by PhillipGallantMedia, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), cropped`},cookies:{title:"Cookie policy",summary:"The small amount of information this site stores in your browser.",updated:g,draft:!0,legal:!0,body:`## What we store

- age_ok: remembers that you confirmed your age, for 30 days
- last_order: lets only your browser open your order confirmation, for 24 hours
- cart: your cart, kept in your browser until you empty or clear it
- holiday-offer-seen: stops the offer window repeating during a visit
- Sign-in cookies: used only by staff in the dashboard
- Live chat: our chat provider, Smartsupp, stores cookies and similar data so a conversation carries over between pages and visits

## No advertising trackers

This site does not currently use advertising or analytics cookies. If that changes, this page will be updated and consent asked where required.

## Your control

You can clear or block these in your browser. The cart and order confirmation will not work without them.

See the [privacy policy](/privacy).`},"age-policy":{title:"Age policy",summary:`Only adults aged ${e} or over may use this shop.`,updated:g,legal:!0,body:`## The rule

You must be ${e} or older to enter the site and to order.

## How we check

You confirm your age when you arrive. We check valid government photo ID at delivery or pickup. No ID means no handover.

## Buying for others

It is unlawful to pass cannabis to a minor. We refuse orders we believe are intended for one.

## Parents and guardians

Parental control software can block this site. Keep any cannabis products locked away.`},"responsible-use":{title:"Responsible use",summary:"Simple habits that keep you and others safe.",updated:g,body:`## Start low

Choose a lower strength, take a small amount and wait. Edibles can take up to two hours.

## Never drive

Do not drive or use machinery after using cannabis.

## Who should avoid it

Anyone underage, pregnant or breastfeeding. Speak to a doctor first if you take medicine or have a heart or mental health condition.

## Store safely

Original packaging, locked away from children and pets.

## Emergencies

For severe symptoms or accidental use by a child or pet, call emergency services or poison control at once.

## Getting support

If use is affecting your life, a doctor or local support service can help.

Nothing on this site is medical advice. Read more in our [guides](/blog).`},accessibility:{title:"Accessibility",summary:"Our aim is a shop everyone can use.",updated:g,body:`## Our aim

We work toward the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.

## What we do

- Keyboard access and visible focus
- Text alternatives for meaningful images
- Readable contrast
- Reduced motion when your device asks for it
- Layouts that work on small screens

## Known limits

The site has not yet had an independent accessibility audit, and some product photos show small label text.

## Tell us

If something is hard to use, email ${d} with the page address and what happened. We can also help you order another way.`}};b.f.licence,a.s(["f",0,j])},32791,a=>{a.s(["f",0,function({category:a,...b}){let c=a?`/shop/${encodeURIComponent(a)}`:"/shop",d=new URLSearchParams;for(let a of["q","strain","brand","effect","thc","min","max"]){let c=b[a];null!=c&&""!==c&&("thc"!==a||0!==c)&&d.set(a,String(c))}return b.deals&&d.set("deals","1"),b.sort&&"newest"!==b.sort&&d.set("sort",b.sort),b.page&&b.page>1&&d.set("page",String(b.page)),d.size?`${c}?${d}`:c}])},81527,a=>{return a.a(async(b,c)=>{try{var d=a.i(47540),e=a.i(43793),f=b([e]);[e]=f.then?(await f)():f;let g={images:{orderBy:{position:"asc"},take:1},variants:{select:{id:!0},take:1},reviews:{where:{status:"APPROVED"},select:{rating:!0}}},h=(0,d.cache)(()=>e.f.category.findMany({where:{products:{some:{active:!0}}},orderBy:{position:"asc"},include:{_count:{select:{products:{where:{active:!0}}}}}}));(0,d.cache)(a=>e.f.category.findUnique({where:{slug:a}})),(0,d.cache)(async()=>{let a=await h();return Promise.all(a.map(async a=>({...a,products:await e.f.product.findMany({where:{active:!0,categoryId:a.id},orderBy:[{featured:"desc"},{createdAt:"desc"}],take:10,include:g})})))}),(0,d.cache)(a=>e.f.product.findFirst({where:{slug:a,active:!0},include:{category:!0,images:{orderBy:{position:"asc"}},variants:{orderBy:{position:"asc"}},reviews:{where:{status:"APPROVED"},orderBy:{createdAt:"desc"}}}})),a.s(["f",0,h]),c()}catch(a){c(a)}},!1)}];})()

//# sourceMappingURL=_0y2vr2586o1c2._.js.map