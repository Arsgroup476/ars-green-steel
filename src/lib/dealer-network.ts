// Set to true and rebuild to restore the locator, dealer data and search copy.
// Keep this module safe for the header to import. Dealer records stay on the server.
export const dealerLocatorEnabled = false;
export const dealerNetworkLabel = dealerLocatorEnabled ? "Find a Dealer" : "Dealer Network";
export const dealerNetworkTitle = dealerLocatorEnabled ? "Dealer Locator" : "Dealer Network";
