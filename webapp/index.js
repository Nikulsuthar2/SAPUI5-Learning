sap.ui.define([
	"sap/ui/core/ComponentContainer"
], (ComponentContainer) => {
	"use strict";

	new ComponentContainer({
		name: "a01-hello-world",
		settings: {		
			id: "a01-hello-world"
		},
		async: true
	}).placeAt("content");
});