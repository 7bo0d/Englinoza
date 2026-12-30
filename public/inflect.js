// Regular forms of verbs, nouns and adjectives. Irregular ones come from the lists in kinds/.
const inflect=(()=>{
 // Longer verbs whose last syllable is stressed double their last letter. Short ones do so by rule.
 const doubled=/^(admit|commit|submit|omit|permit|regret|prefer|refer|defer|deter|infer|confer|occur|concur|incur|compel|control|patrol|equip|rebut|abet|abhor|transmit|acquit|rebel|unplug|embed|quit|quiz|outwit|begin|forget|upset|offset|transfer|annul|extol)$/
 const single=/^[^aeiou]*[aeiou][bdfgklmnprtvz]$/
 const doubles=w=>doubled.test(w)||single.test(w)&&!/^qu[aeiou]$/.test(w)
 const s=w=>/(s|x|z|ch|sh)$/.test(w)?w+'es':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ies':/^(go|undergo|do|undo|redo|potato|tomato|hero|echo|veto|mango|volcano|mosquito|buffalo)$/.test(w)?w+'es':w+'s'
 const third=w=>w==='be'?'is':w==='have'?'has':s(w)
 const past=w=>/e$/.test(w)?w+'d':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ied':doubles(w)?w+w.at(-1)+'ed':/ic$/.test(w)?w+'ked':w+'ed'
 const ing=w=>/ie$/.test(w)?w.slice(0,-2)+'ying':/(ee|oe|ye)$/.test(w)||w==='be'?w+'ing':/e$/.test(w)?w.slice(0,-1)+'ing':doubles(w)?w+w.at(-1)+'ing':/ic$/.test(w)?w+'king':w+'ing'
 const plural=w=>w==='stomach'?'stomachs':/man$/.test(w)&&!/^(human|german|roman|shaman)$/i.test(w)?w.slice(0,-3)+'men':s(w)
 const degree=(w,rule)=>rule==='e'?[w+'er',w+'est']:rule==='r'?[w+'r',w+'st']:rule==='d'?[w+w.at(-1)+'er',w+w.at(-1)+'est']:rule==='y'?[w.slice(0,-1)+'ier',w.slice(0,-1)+'iest']:['more '+w,'most '+w]
 return {third,past,ing,plural,degree}
})()
