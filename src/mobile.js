const { FONT } = require('./lib');
const wrap = (title, name, h) => `<!doctype html>
<html lang="nb">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
${FONT}
<style>body{margin:0}</style>
</helmet>
<div style="width:390px;min-height:${h}px;background:#fff;font-family:Google Sans Flex,system-ui,sans-serif">
<dc-import name="${name}" hint-size="390px,${h}px"></dc-import>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":390,"height":${h}}}'>
class Component extends DCLogic {
  renderVals() { return {}; }
}
</script>
</body>
</html>
`;
module.exports = {
  'MobilForside.dc.html': wrap('Forside på mobil', 'Main', 20501),
  'MobilPriser.dc.html': wrap('Priser på mobil', 'Priser', 4443),
  'MobilBestill.dc.html': wrap('Bestill på mobil', 'Bestill', 3330),
};
