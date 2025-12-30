// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract IdentityRegistry {

    enum Role { None, Candidate, SkillValidator, Organization }

    struct User {
        string did;
        Role role;
        bool isRegistered;
    }

    mapping(address => User) public users;

    event UserRegistered(address user, string did, Role role);

    function registerUser(Role _role) external {
        require(!users[msg.sender].isRegistered, "Already registered");
        require(_role != Role.None, "Invalid role");

        string memory did = string(
            abi.encodePacked("did:ethr:", toAsciiString(msg.sender))
        );

        users[msg.sender] = User(did, _role, true);

        emit UserRegistered(msg.sender, did, _role);
    }

    // Helper function
    function toAsciiString(address x) internal pure returns (string memory) {
        bytes memory s = new bytes(42);
        s[0] = "0"; s[1] = "x";
        for (uint i = 0; i < 20; i++) {
            bytes1 b = bytes1(uint8(uint(uint160(x)) / (2**(8*(19 - i)))));
            bytes1 hi = bytes1(uint8(b) / 16);
            bytes1 lo = bytes1(uint8(b) - 16 * uint8(hi));
            s[2*i+2] = char(hi);
            s[2*i+3] = char(lo);
        }
        return string(s);
    }

    function char(bytes1 b) internal pure returns (bytes1) {
        return (uint8(b) < 10) ? bytes1(uint8(b) + 48) : bytes1(uint8(b) + 87);
    }
}
