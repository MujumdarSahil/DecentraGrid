// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "./EToken.sol";

contract EnergyMarket {
    EToken public eToken;
    
    struct EnergyListing {
        uint256 id;
        address producer;
        uint256 amount; // kWh
        uint256 pricePerKwh; // in EToken
        uint256 timestamp;
        bool isActive;
        bool isSold;
        address buyer;
    }
    
    struct Transaction {
        uint256 listingId;
        address producer;
        address consumer;
        uint256 amount;
        uint256 totalPrice;
        uint256 timestamp;
        bool isCompleted;
    }
    
    mapping(uint256 => EnergyListing) public energyListings;
    mapping(uint256 => Transaction) public transactions;
    mapping(address => uint256[]) public userListings;
    mapping(address => uint256[]) public userTransactions;
    
    uint256 public nextListingId = 1;
    uint256 public nextTransactionId = 1;
    
    event EnergyListed(uint256 indexed listingId, address indexed producer, uint256 amount, uint256 pricePerKwh);
    event EnergyPurchased(uint256 indexed listingId, address indexed buyer, uint256 amount, uint256 totalPrice);
    event TransactionCompleted(uint256 indexed transactionId);
    
    constructor(address _eTokenAddress) {
        eToken = EToken(_eTokenAddress);
    }
    
    function listEnergy(uint256 _amount, uint256 _pricePerKwh) external {
        require(_amount > 0, "Amount must be greater than 0");
        require(_pricePerKwh > 0, "Price must be greater than 0");
        
        uint256 listingId = nextListingId++;
        
        energyListings[listingId] = EnergyListing({
            id: listingId,
            producer: msg.sender,
            amount: _amount,
            pricePerKwh: _pricePerKwh,
            timestamp: block.timestamp,
            isActive: true,
            isSold: false,
            buyer: address(0)
        });
        
        userListings[msg.sender].push(listingId);
        
        emit EnergyListed(listingId, msg.sender, _amount, _pricePerKwh);
    }
    
    function purchaseEnergy(uint256 _listingId, uint256 _amount) external {
        EnergyListing storage listing = energyListings[_listingId];
        require(listing.isActive, "Listing is not active");
        require(!listing.isSold, "Energy already sold");
        require(_amount <= listing.amount, "Insufficient energy available");
        require(msg.sender != listing.producer, "Cannot buy your own energy");
        
        uint256 totalPrice = _amount * listing.pricePerKwh;
        require(eToken.balanceOf(msg.sender) >= totalPrice, "Insufficient EToken balance");
        
        // Transfer EToken from buyer to producer
        eToken.transferFrom(msg.sender, listing.producer, totalPrice);
        
        // Update listing
        listing.amount -= _amount;
        if (listing.amount == 0) {
            listing.isSold = true;
            listing.buyer = msg.sender;
        }
        
        // Create transaction record
        uint256 transactionId = nextTransactionId++;
        transactions[transactionId] = Transaction({
            listingId: _listingId,
            producer: listing.producer,
            consumer: msg.sender,
            amount: _amount,
            totalPrice: totalPrice,
            timestamp: block.timestamp,
            isCompleted: true
        });
        
        userTransactions[msg.sender].push(transactionId);
        userTransactions[listing.producer].push(transactionId);
        
        emit EnergyPurchased(_listingId, msg.sender, _amount, totalPrice);
        emit TransactionCompleted(transactionId);
    }
    
    function cancelListing(uint256 _listingId) external {
        EnergyListing storage listing = energyListings[_listingId];
        require(listing.producer == msg.sender, "Only producer can cancel");
        require(listing.isActive, "Listing is not active");
        require(!listing.isSold, "Cannot cancel sold listing");
        
        listing.isActive = false;
    }
    
    function getActiveListings() external view returns (EnergyListing[] memory) {
        uint256 activeCount = 0;
        for (uint256 i = 1; i < nextListingId; i++) {
            if (energyListings[i].isActive && !energyListings[i].isSold) {
                activeCount++;
            }
        }
        
        EnergyListing[] memory activeListings = new EnergyListing[](activeCount);
        uint256 index = 0;
        
        for (uint256 i = 1; i < nextListingId; i++) {
            if (energyListings[i].isActive && !energyListings[i].isSold) {
                activeListings[index] = energyListings[i];
                index++;
            }
        }
        
        return activeListings;
    }
    
    function getUserListings(address _user) external view returns (uint256[] memory) {
        return userListings[_user];
    }
    
    function getUserTransactions(address _user) external view returns (uint256[] memory) {
        return userTransactions[_user];
    }
    
    function getListing(uint256 _listingId) external view returns (EnergyListing memory) {
        return energyListings[_listingId];
    }
    
    function getTransaction(uint256 _transactionId) external view returns (Transaction memory) {
        return transactions[_transactionId];
    }
}
