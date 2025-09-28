// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
}

contract TokenFaucet {
    IERC20 public token;
    address public owner;
    uint256 public dripAmount;
    uint256 public cooldownTime;
    
    mapping(address => uint256) public lastDrip;
    mapping(address => uint256) public totalClaimed;
    
    event TokensDispensed(address indexed recipient, uint256 amount);
    event FaucetRefilled(uint256 amount);
    event DripAmountUpdated(uint256 newAmount);
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Not the owner");
        _;
    }
    
    modifier canDrip() {
        require(
            block.timestamp >= lastDrip[msg.sender] + cooldownTime,
            "Cooldown period not met"
        );
        _;
    }
    
    constructor(
        address _token,
        uint256 _dripAmount,
        uint256 _cooldownTime
    ) {
        token = IERC20(_token);
        owner = msg.sender;
        dripAmount = _dripAmount;
        cooldownTime = _cooldownTime;
    }
    
    function drip() external canDrip {
        require(
            token.balanceOf(address(this)) >= dripAmount,
            "Insufficient faucet balance"
        );
        
        lastDrip[msg.sender] = block.timestamp;
        totalClaimed[msg.sender] += dripAmount;
        
        require(token.transfer(msg.sender, dripAmount), "Transfer failed");
        
        emit TokensDispensed(msg.sender, dripAmount);
    }
    
    function getTimeUntilNextDrip(address user) external view returns (uint256) {
        uint256 nextDripTime = lastDrip[user] + cooldownTime;
        if (block.timestamp >= nextDripTime) {
            return 0;
        }
        return nextDripTime - block.timestamp;
    }
    
    function getFaucetBalance() external view returns (uint256) {
        return token.balanceOf(address(this));
    }
    
    function setDripAmount(uint256 _newAmount) external onlyOwner {
        dripAmount = _newAmount;
        emit DripAmountUpdated(_newAmount);
    }
    
    function setCooldownTime(uint256 _newCooldown) external onlyOwner {
        cooldownTime = _newCooldown;
    }
    
    function withdrawTokens(uint256 amount) external onlyOwner {
        require(token.transfer(owner, amount), "Transfer failed");
    }
    
    function emergencyWithdraw() external onlyOwner {
        uint256 balance = token.balanceOf(address(this));
        require(token.transfer(owner, balance), "Transfer failed");
    }
}
