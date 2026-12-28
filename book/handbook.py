"""Build the illustrated studio handbook after node book/plates.cjs."""
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from io import BytesIO
from base64 import b64decode
import json,os
os.chdir(Path(__file__).resolve().parents[1])
D=Path('proof')
assets=json.loads(Path('src/thumbs.json').read_text('utf8'))
data=json.loads((D/'register.json').read_text('utf8'))
fonts=Path('C:/Windows/Fonts')
for key,name in [('title','georgia.ttf'),('italic','georgiai.ttf'),('sans','segoeui.ttf'),('medium','seguisb.ttf')]:
 fm.registerFont(TTFont(key,str(fonts/name)))
W,H=570,800
c=canvas.Canvas('docs/ANTHOS_V1.0_Handbook.pdf',pagesize=(W,H),pageCompression=1)
c.setTitle('ANTHOS V1.0 | The floral studio handbook')
c.setAuthor('ANTHOS')
ink='#F7EFE5';dim='#C9C3CE';gold='#ECCA9D';edge='#383344';night='#100F19';panel='#1C1A26'
def fill(value): c.setFillColor(HexColor(value))
def text(x,y,s,font='sans',size=12,color=ink,align='left'):
 fill(color);c.setFont(font,size)
 w=fm.stringWidth(s,font,size)
 if align=='center':x-=w*.5
 if align=='right':x-=w
 assert x>=0 and x+w<=W+.05 and 0<y<H,(s,x,w,y)
 c.drawString(x,H-y,s)
def rect(x,y,w,h,color=panel,rad=10):
 fill(color);c.roundRect(x,H-y-h,w,h,rad,stroke=0,fill=1)
def rule(y):
 c.setStrokeColor(HexColor(edge));c.setLineWidth(.65);c.line(36,H-y,W-36,H-y)
def img(file,x,y,w,h):
 if isinstance(file,str) and file in assets: src=ImageReader(BytesIO(b64decode(assets[file].split(',')[1])))
 else:src=str(D/file)
 c.drawImage(src,x,H-y-h,w,h,mask='auto',preserveAspectRatio=True,anchor='c')
def para(x,y,s,width=494,size=12.35,lead=17.3,color=dim):
 line=''
 for word in s.split():
  trial=(line+' '+word).strip()
  if fm.stringWidth(trial,'sans',size)>width:
   text(x,y,line,'sans',size,color);y+=lead;line=word
  else:line=trial
 text(x,y,line,'sans',size,color)
 return y+lead
def tip(y,title,desc,x=38,width=493):
 text(x,y,title,'medium',14,gold)
 return para(x,y+22,desc,width)+17
def page(k,title,subtitle='',tag='STUDIO'):
 c.bookmarkPage('p'+str(k));c.addOutlineEntry(title,'p'+str(k))
 rect(0,0,W,H,night,0)
 text(36,40,'A N T H O S','title',14,gold)
 text(534,40,tag,'medium',10,dim,'right');rule(56)
 text(36,107,title,'title',30)
 if subtitle:para(38,137,subtitle,size=12.5)
 rule(748);text(36,773,'V1.0    /    Floral studio handbook','sans',10,dim);text(535,773,str(k).zfill(2),'medium',11,gold,'right')
def end(y=0):
 assert y<758,('overflow',c.getPageNumber(),y)
 c.showPage()
rect(0,0,W,H,night,0)
text(285,67,'A N T H O S','title',38,gold,'center')
text(285,102,'The floral studio handbook','italic',19,ink,'center')
img('study0.jpg',54,119,462,565)
text(285,723,'V E R S I O N     1 . 0','medium',11,gold,'center')
text(285,755,'Windows  /  iPhone  /  iPad','sans',11,dim,'center')
end()
page(2,'Your first arrangement','Start with one flower or choose a finished bouquet to edit. Nothing is planted or saved until you choose it.')
img('studio.jpg',36,178,498,308)
y=tip(519,'Pick a bloom','In Library, open Flowers. Try Alstroemeria. Select a swatch or enter six HEX digits under Custom. Choose a quantity and press Add to bouquet.')
y=tip(y,'Shape it in the viewer','Drag sideways to rotate or vertically to tilt. Scroll or pinch to zoom. Double-tap to reset. Pause rotation or use full screen for a closer look.')
y=tip(y,'Save a copy','Choose Save, give your design a name and confirm. My bouquets opens your album. Undo and redo are also available with Ctrl or Command and Z or Shift-Z.')
end(y)
page(3,'In the studio','On a phone, Library and Bouquet open as drawers. Rotate the phone for a side-by-side view. Close a drawer to see the whole design.')
img('inspector.jpg',36,186,204,442)
x,w=266,263
y=tip(207,'Find a plant','Search by common or botanical name, an alias or a colour. The filter icon opens sorting, size, growth, shape, colour and favourites.',x,w)
y=tip(y,'Keep a palette','The heart on a tile favourites that model. Choose Recently used, Most used or Newest to reorder the library.',x,w)
y=tip(y,'Build in groups','Add the same rose twice for two groups. Give one a pale centre placement and move the other to the edge in cerise. Each keeps its own colour, quantity and seed.',x,w)
y=tip(y,'Respect the stem limits','A spray counts as one stem. Combine up to 100 flowers with up to 50 foliage stems. On slower devices try Economy in Settings.',x,w)
y=tip(max(y,668),'A blank canvas','The plus beside Bouquet starts a new design. The plus beside each section opens the library for that component. Undo can recover the previous design.')
end(y)
page(4,'Placement and variation','Arrange sets the bouquet defaults. Open a botanical group to override only its own settings. Use global settings removes those overrides.')
y=tip(200,'Start with the silhouette','Rounded gives a compact dome. Natural allows looser growth and uneven heights. Cascading lifts the back and encourages a spill towards the front.')
y=tip(y,'Set the proportions','Spacing opens or closes gaps. Bloom size changes each head or frond. Stem height raises or lowers it above the grip. Outward tilt changes the facing. Height variation introduces an uneven skyline.')
y=tip(y,'Choose a placement','Auto balances mass and colour. Even spreads a group out. Centre and Perimeter bias stems inward and outward. Clustered favours nearby neighbours. Unrestricted removes the usual size priority. These preferences soften when the bouquet is crowded.')
y=tip(y,'Try another arrangement','Randomness controls irregularity. Shuffle below the viewer changes the floral seed. Shuffle inside a group changes its local variation while the other groups stay put. Wrapping has separate shuffle controls.')
y=tip(y,'Compare two versions','Duplicate a group, alter its colour, and try a new placement. Undo steps back through changes. Reset arrangement restores global defaults while preserving group overrides. Save a copy to keep both versions.')
end(y)
def atlas(k,title,ids,description):
 page(k,title,description,'BOTANICAL INDEX')
 rows=(len(ids)+3)//4
 for i,key in enumerate(ids):
  sp=data['plants'][key];h=539/rows;w=124.8
  x=36+i%4*w;y=178+i//4*h
  rect(x,y,w-6,h-7,panel,9);img(key,x+9,y+2,w-24,h-35)
  name=sp['name'];size=min(11.3,108/fm.stringWidth(name,'sans',1))
  text(x+(w-6)/2,y+h-16,name,'sans',size,ink,'center')
 end()
flowers=[k for k,v in data['plants'].items() if not v['green']]
greens=[k for k,v in data['plants'].items() if v['green']]
atlas(5,'The original garden',flowers[:24],'These are the original 24 species. Rose now includes cerise and antique mauve. Hydrangea has a softer four-lobed floret and a new rose pink.')
atlas(6,'The florist collection',flowers[24:40],'The first six are the new florist staples. Search for Caspia to find Limonium, or Santini to find Button mum. Spray rose includes ten distinct presets.')
atlas(7,'Wild and sculptural',flowers[40:],'Pair tall specimens with rounded blooms. Try a single Bird of paradise, then add a low collar of leaves and just a few of the finer sprays.')
atlas(8,'Leaves and light',greens,'Six fantasy models follow the sixteen natural greens. In Foliage, filter Shape by Fantasy and try Moonlight to see the luminous details.')
def objects(k,title,names,desc,helptext):
 page(k,title,desc,'FINISHES')
 for i,(key,name) in enumerate(names):
  x=36+124.8*(i%4);y=174+109*(i//4)
  rect(x,y,119,103);img(key,x+7,y+1,105,79)
  text(x+59.5,y+92,name,'sans',min(11,109/fm.stringWidth(name,'sans',1)),ink,'center')
 tip(647,*helptext);end()
objects(9,'Thirteen materials',[('W'+str(i),s) for i,s in enumerate(data['sheets']) if i],'Add up to five sheets, starting with the lining. Arrows move a layer inward or outward. Open it to change material, hide, duplicate, shuffle or remove it.',('Control the silhouette','Try Korean folded or Ruffled for peaks, Minimal for a short collar and Full length for covered stems. Choose distinct inside and outside colours and finishes. Adjust width, height, folds, tightness and irregularity.'))
objects(10,'At the grip',[('T'+k,v) for k,v in data['ribbons'].items()],'Each accessory attaches around the gathered paper or bare stems. Duplicate to combine positions. Use Around grip to separate pendants and bows.',('Finish by hand','Set ribbon width, loop count and tails. Give a tag up to 28 characters. Adjust twine thickness, pearl count or lace pattern. To remove all paper, delete the layers and leave your chosen tie in place.'))
page(11,'An evening bouquet','Open The night garden, then switch between Moonlight and Midnight. Compare the glow on the grip with the light reflected by the paper.','LIGHT')
img('study3.jpg',36,173,257,326)
y=tip(208,'Set the room','In Light, choose Daylight, Golden glow, Moonlight or Midnight. Change ambient light, key colour, intensity and direction. Glow softens the light around luminous points.',311,221)
y=tip(y,'Light the lantern','Choose a frame, then a separate light colour. Set size, drop and brightness. A setting of zero leaves the lantern unlit. Try gentle flicker.',311,221)
y=tip(max(y,546),'Keep the scene responsive','Up to four lanterns illuminate surfaces at once. Additional lanterns retain their luminous interiors and halos. Fairy lights and thread add accents without another scene light.')
y=tip(y,'Pixelation and motion','Settings controls animation, twinkling, rotation, image quality and three levels of pixelation. Reduced motion suppresses animated light effects. Gift lighting can be set separately.')
end(y)
page(12,'Your personal album','Save is explicit. Your album is local to the browser and site. Another device, browser, Home Screen installation or local file can have a different album.','COLLECTION')
y=tip(202,'Save a design','Choose Save, enter a name and optional description, mark a favourite if desired and confirm. Editing a saved entry offers an update or a new copy. Undo or redo can detach a draft from the original entry.')
y=tip(y,'Open My bouquets','Select the picture or Edit to work on a design. The heart changes favourite status. Duplicate creates a separate entry. Gift opens the presentation controls. Delete removes only the local entry.')
y=tip(y,'Back up before changing devices','Back up all downloads an .anthos file with your album and favourite assets. Individual Export includes the selected bouquet. Credentials and published-link management records are excluded.')
y=tip(y,'Restore on another device','Open My bouquets, select Import and pick your file. Backups and album entries are added as copies. Importing a design from Share opens it for editing. Press Save to keep it in your album.')
y=tip(y,'When storage is full','Export the current design in Share and make a full backup before removing older entries. Private browsing and clearing site data can erase local designs. On iPhone, use Files to keep a separate copy.')
end(y)
page(13,'Wrap it as a gift','Choose Share, then Gift. Write a recipient and message. Enable Greeting card to place the message on its own panel.','GIFTS')
img('gift.jpg',60,176,185,396);img('reveal.jpg',322,176,185,396)
y=tip(598,'Set the moment','Change box and ribbon colours, background, decorations, motion and reveal. Gift lighting overrides the bouquet only during presentation.')
y=tip(y,'Preview before sending','Tap the box to reveal the bouquet. Back to preview settings returns to your draft. Recipients can choose Open studio to explore their own copy.')
end(y)
page(14,'Three ways to share','Check the recipient and message before sending. Links and exported designs contain the gift settings. Share a clean copy if the note is personal.','SHARING')
y=tip(199,'A self-contained link','Use Share without GitHub to copy a full recipe link. No bouquet is uploaded. If you opened the Windows file, enter the HTTPS address of a hosted V1.0 copy or send the portable fragment. Paste fragments in My bouquets under Open a self-contained link.')
y=tip(y,'An offline file','Export .anthos in Share. On the other device, open My bouquets and choose Import. This avoids long messages being cut off. To view the greeting, use Share, Gift and Preview gift.')
y=tip(y,'A short public link','After publisher setup, choose Publish a new copy or Publish gift snapshot. Wait for GitHub confirmation before copying the short URL. Recipients need internet access but no account.')
y=tip(y,'Updates and retention','In Share, expand a publication to check its revision, copy or unpublish it. A normal bouquet can be updated at the same URL. Gifts are independent snapshots. Publish a fresh gift for changes. Keep a copy of important links.')
y=tip(y,'Public means readable','The data repository exposes designs and messages. An unpredictable ID provides no privacy. Removing a file can leave copies in Git history, caches and backups.')
end(y)
page(15,'Connect a publisher','One setup per trusted browser. Sharing without publishing works independently of this configuration.','PUBLISHING')
y=tip(195,'For the repository owner','Create a fine-grained GitHub token with an expiry. Choose only ANTHOS-Bouquets and give Contents read and write access. Leave other optional permissions off. Never use the application repository or send your token to another person.')
y=tip(y,'Verify and connect','In Settings, open GitHub publishing. Check the owner, data repository and branch. Choose Remember this device if desired, paste the token and verify. The check confirms identity, repository and branch access. Your first successful publish verifies writing.')
y=tip(y,'For a second account','The owner first enables GitHub App sign-in using the publisher guide and invites the second account as a collaborator on the data repository. Accept the invitation. Open the same hosted studio with #publisher at the end of its address.')
y=tip(y,'Sign in once','Choose Remember this device and Sign in with GitHub App. Enter the one-time code on GitHub, approve using your own account and return to the studio. The setup link carries no key or permission. Each account is separately revocable.')
y=tip(y,'Replace or disconnect','Verify a replacement token or sign in again. Disconnect removes the local connection. Revoke the token or app authorization on GitHub to invalidate it. Browser encryption cannot protect against hostile scripts on the same site or someone using your unlocked browser.')
end(y)
page(16,'Opening older bouquets','V0.1 recipes, #b= links and #gift= links continue to open. New arrangements use a versioned design with separate seeds for each group and layer.','REFERENCE')
y=tip(192,'Use a typed code','Enable Legacy code entry in Settings. The V0.1 guide contains the original plants, papers, decorations, examples and lessons. Try 3-AC1,2-XA1 for three red roses with two eucalyptus stems.')
y=tip(y,'Keep the original view','The V0.1 parser retains its 50 flower and 25 foliage limits. A visual arrangement or material edit moves the bouquet to V1.0. Undo restores its previous form. Export a copy before exploring.')
y=tip(y,'Open on Windows or iPhone','Windows can open the standalone HTML directly in a WebGL browser. For iPhone or iPad, open the hosted V1.0 site in Safari. A file preview may block scripts. Do not use a V0.1 site for new links.')
y=tip(y,'If something does not open','For short links check the network and the public file. A rate limit can delay retrieval. Try the self-contained link or ask for the file. If the 3D view is missing, use a WebGL-enabled browser and check hardware acceleration.')
y=tip(y,'Before leaving','Keep your .anthos backup somewhere separate from the device. Offline creation needs no connection, but publishing and receiving short links require GitHub.')
end(y)
c.save()
