// Deep links can be given as ?route=pokemon/piplup (404.html redirects /pokemon/piplup here).
(function () {
	var match = /[?&]route=([^&#]*)/.exec(location.search);
	if (!match || !window.history || !history.replaceState) return;
	var route = decodeURIComponent(match[1].replace(/\+/g, ' ')).replace(/^\/+/, '');
	history.replaceState(null, '', DexRoot + route + location.hash);
})();

var Pokedex = Panels.App.extend({
	root: DexRoot,
	topbarView: Topbar,
	backButtonPrefix: '<i class="fa fa-chevron-left"></i> ',
	states2: {
		'pokemon/:pokemon': PokedexPokemonPanel,
		'moves/:move': PokedexMovePanel,
		'locations/:location': PokedexLocationPanel,
		'items/:item': PokedexItemPanel,
		'abilities/:ability': PokedexAbilityPanel,
		'types/:type': PokedexTypePanel,
		'categories/:category': PokedexCategoryPanel,
		'tags/:tag': PokedexTagPanel,
		'egggroups/:egggroup': PokedexEggGroupPanel,
		'tiers/:tier': PokedexTierPanel,
		'articles/:article': PokedexArticlePanel,

		'': PokedexSearchPanel,
		'pokemon/': PokedexSearchPanel,
		'moves/': PokedexSearchPanel,
		'locations/': PokedexSearchPanel,
		':q': PokedexSearchPanel
	},
	initialize: function() {
		this.routePanel('*path', PokedexSearchPanel); // catch-all default

		for (var i in this.states2) {
			this.routePanel(i, this.states2[i]);
		}
	}
});
var pokedex = new Pokedex();
