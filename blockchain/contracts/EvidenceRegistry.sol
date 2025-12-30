// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract EvidenceRegistry {

    struct Evidence {
        string ipfsHash;
        string skill;
        uint256 timestamp;
    }

    mapping(address => Evidence[]) private evidences;

    event EvidenceSubmitted(
        address indexed user,
        string skill,
        string ipfsHash
    );

    function submitEvidence(
        string memory _skill,
        string memory _ipfsHash
    ) external {
        evidences[msg.sender].push(
            Evidence(_ipfsHash, _skill, block.timestamp)
        );

        emit EvidenceSubmitted(msg.sender, _skill, _ipfsHash);
    }

    function getEvidences(address user)
        external
        view
        returns (Evidence[] memory)
    {
        return evidences[user];
    }
}
