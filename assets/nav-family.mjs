import {familyLinkPolicy,observeFamilyLinks} from "./openaa-ui/scripts/family-links.mjs?v=38147d6133ac";
const accepts = familyLinkPolicy([{"url":"https://openaa.com/"},{"url":"https://go.openaa.com/"},{"url":"https://en.openaa.com/"},{"url":"https://nav.openaa.com/"},{"url":"https://dmv.openaa.com/"},{"url":"https://tools.openaa.com/"},{"url":"https://box.openaa.com/"},{"url":"https://number.openaa.com/"}]);
observeFamilyLinks(document, accepts, new URL(location.pathname,"https://nav.openaa.com"));
