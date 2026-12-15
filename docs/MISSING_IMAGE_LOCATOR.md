# Legacy external image recovery locator

Generated from production Ghost HTML on 2026-12-16. Recover only exact
originals; do not substitute similarly named images. The latest production
crawl found ten URLs still returning `404`: all five entries under
`can-desci-save-science` and all five under
`futures-of-ethereum-ii-improving-censorship-resistance`. The other entries
responded during that crawl but remain on expiring Google-hosted URLs and are
retained here for migration to Ghost-owned storage.

## a-complete-guide-to-uniswap-v4-1

1. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `1466677c43320af4`)
   **Context:** y a small fraction of the liquidity actively participates in transactions, while the rest remains idle. This inefficiency worsens the capital efficiency of DEXs, particularly in stablecoin pairs. Uniswap V3 To address these issues in Uniswap V2, UniSwap V3 introduced concentrated liquidity. This mechanism allows liquidity providers (LPs) to define specific price ranges where their liquidity will be active. [MISSING IMAGE] (Concentrated Liquidity in Uniswap V3 | Source: Uniswap V3 whitepaper) As

2. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `0e5d19ecc6bbb341`)
   **Context:** LPs provide. Therefore, LPs are incentivized to set narrower price ranges close to the current price, allowing them to earn higher fees. This mechanism increases capital efficiency and reduces slippage across the pool. A prime example of this effect is Uniswap V3’s USDC-DAI pool on the Ethereum mainnet. As illustrated in the image below, most of the liquidity in this pool is concentrated in the price range of $0.9998 to $1.0002. [MISSING IMAGE] (DAI-USDC Pool at Uniswap V3 | Source: app.uniswap.

3. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `a70a9a91b86f9ec0`)
   **Context:** h of these features and explore the benefits they provide. Singleton Architecture Until Uniswap V3, the protocol had two separate components: Factory and Pool. Whenever a new pool was created, the Factory contract deployed a new Pool contract. However, in Uniswap V4, a single contract called PoolManager manages all pools. This new structure allows for cheaper swap routing across multiple pools. [MISSING IMAGE] (Swap Routing at Uniswap V4 vs. V3 | Source: Uniswap Blog ) For example, consider a ro

4. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `7c5e31db7b12a6a5`)
   **Context:** n Uniswap V4, three key components are involved: User : Requests a swap through the Router contract. Router : Receives the user’s tokens and forwards the request to Uniswap’s core contract. PoolManager : Executes the swap logic and transfers the requested tokens back to the user. The interactions between these components can be visualized as follows: [MISSING IMAGE] (Initial Swap Process at Uniswap V4) When the user interacts with the DEX interface to initiate a swap, the Router calls the unlock

5. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `7b592562ad6a6d1f`)
   **Context:** inside the Router’s callback function, unlockCallback , which calls multiple functions within the PoolManager to execute the requested action. In a swap scenario, unlockCallback carries out two key steps: Modifies balances and calculates outstanding debts Settles debts and finalizes the swap The overall process can be visualized as follows: [MISSING IMAGE] (Debt Settlement Process at unlockCallback() function at Uniswap V4) One crucial point to note is that throughout this transaction, certain v

6. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `8fac28b4d4877551`)
   **Context:** ld always return to zero at the start and end of the transaction. Ethereum provides a specific storage type for such temporary data: transient storage. This was introduced through EIP-1153 in the Dencun upgrade (2024). Transient storage behaves similarly to standard Ethereum storage but is only valid within a single transaction. Once the transaction ends, all transient storage values are automatically reset, as illustrated below: [MISSING IMAGE] (Mechanism of Transient Storage) Since transient s

7. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `d8e90aec8971af35`)
   **Context:** swap V4 adopts a unique "debt settlement" model designed to optimize gas efficiency through transient storage, making swaps significantly cheaper than Uniswap V3. This efficiency is evident in real transactions. Below is an example where Hayden Adams attempted to swap 0.3 ETH for USDT. Despite Uniswap V4’s ETH-USDT pool having only ~$400K in liquidity, the Uniswap Router selected it as the optimal path due to V4’s gas efficiency. [MISSING IMAGE] (Uniswap Routing Result for ETH-USDT swap | Source

8. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `d8ff56b66dc01e1c`)
   **Context:** tionally, testing hooks becomes inconvenient because developers must repeatedly find a new valid address each time they deploy a modified contract. To simplify this, Uniswap provides a tool called HookMiner . This library automates the address mining process and allows developers to efficiently find valid addresses for their hooks during testing. [MISSING IMAGE] (V4 Hook Address Mining Tool | Source: v4hookaddressminer.xyz ) Additionally, a web-based UI tool, V4 Hook Address Miner , has been dev

9. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `467d2f8f4bed3680`)
   **Context:** the responsibility for handling security risks associated with malicious hooks falls on the fillers who process user intents. In other words, if you are swapping tokens using UniswapX within the official Uniswap interface, you do not need to worry about malicious hooks. However, liquidity providers (LPs) need to be more cautious. When providing liquidity in Uniswap V4, the interface allows users to specify the hook address associated with the pool. [MISSING IMAGE] (Liquidity Provision Interface

10. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `46cd537734c8fc16`)
    **Context:** lex. This is because, in addition to finding the optimal swap path, the routing algorithm must now also account for the logic embedded within each hook. As we discussed earlier, hooks can contain arbitrary logic. Although it is possible to determine which functions a hook implements based on its address, the actual behavior of the hook cannot be known without executing it. This uncertainty makes routing in Uniswap V4 significantly more challenging. [MISSING IMAGE] (Routing Problem at Uniswap V4

11. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `68496606f01dd256`)
    **Context:** profit opportunities. Therefore, if a hook has demonstrated reliability, it is worth considering how to incentivize fillers to include it in their routing logic. Given these challenges, a transparent dashboard for hook-related information becomes crucial. The community has already started building such tools, with the most prominent example being HookRank , which is modeled after L2Beat for Uniswap V4 hooks. [MISSING IMAGE] (HookRank | Source: hookrank.io ) On HookRank, users can view: The name

12. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `d7d382c41238eeac`)
    **Context:** wap V4 Hook Ecosystem As of February 2025, Uniswap V4 is still in its early stages, having been released only a few weeks ago. However, various teams are already building products utilizing hooks on Uniswap V4. In this section, we will explore notable projects that are leveraging Uniswap V4 hooks and examine the potential scope of protocols that can be built using this new framework. Current Hook Landscape [MISSING IMAGE] (Uniswap V4 Hook Landscape) &nbsp; The diagram illustrates various use cas

13. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `2625f68953ef8643`)
    **Context:** wap are also significantly impactful on liquidity providers (LPs). Simply put, LPs suffer a reduction in profitability due to MEV. This issue has been studied under the name Loss-Versus-Rebalancing (LVR). LVR occurs because time in a DEX is divided into discrete blocks, meaning that LPs cannot dynamically manage their positions in real-time. As a result, LPs incur losses when compared to an ideal environment where they could rebalance continuously. [MISSING IMAGE] (LVR & IL of LP at dynamic mark

14. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `7746cf5ca5a93977`)
    **Context:** on the DEX to profit again. Once again, LPs are forced to execute trades at worse-than-market prices. In other words: "DEX LPs have no choice but to give away all profit opportunities from market volatility to arbitrageurs." "LPs should ideally be able to dynamically rebalance their positions to capture these profits, but instead, they lose out due to their inability to do so." This is the fundamental concept of LVR. [MISSING IMAGE] (Toxicity of Uniswap V3 Order Flow | Source: An Automated Marke

15. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `dacb4abca038e950`)
    **Context:** djustments, the Arrakis Hook uses the afterSwap function. After each swap, it recalculates the amount of collateral that the arbitrageur can reclaim based on how much the pool price has deviated from the committed price. As a result, MEV extraction is significantly reduced, minimizing LVR and improving LP profitability. Simulations that analyze the performance of LPs under different LVR-minimization strategies can further confirm this. [MISSING IMAGE] (Profitability of LPs at different strategie

16. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `4c566d40b4f2cd46`)
    **Context:** nimizing Hook enforces predictable arbitrage behaviors that reduce MEV leakage and significantly boost LP profitability. Sorella Angstrom – An AVS-Based LVR Minimization Hook Sorella's Angstrom is another App-Specific Sequencing (ASS) solution designed to minimize LVR using Uniswap V4 Hooks. Sorella combines AVS-based off-chain consensus with Uniswap V4 Hooks to create a unique MEV redistribution mechanism. [MISSING IMAGE] (Angstrom Architecture | Source: Sorella Blog ) The user flow in Angstrom

17. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `8314c496f5e76528`)
    **Context:** the initial market price, the price rapidly decreases. After discovering the initial market price, the price gradually increases based on a dynamic bonding curve. In the first phase, a Dutch auction is conducted, during which the token price decreases over time, using ticks that represent price levels in Uniswap V3 and V4. This auction continues until a buyer appears, helping to determine the token’s initial price. [MISSING IMAGE] (Target Tick Decay Over Time | Source: Doppler Whitepaper ) Once

18. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `2caa0df82a247a14`)
    **Context:** et conditions. Doppler divides the bonding curve’s progression into epochs: If enough tokens are sold within an epoch, the bonding curve shifts upward. If not enough tokens are sold, the bonding curve shifts downward. This approach ensures that price discovery reflects actual market demand more accurately and disrupts predictable bot behavior, making sniper attacks and MEV extraction more difficult. [MISSING IMAGE] (Dynamic Bonding Curves | Source: Doppler Whitepaper ) Additionally, instead of d

## can-desci-save-science

1. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `afe0436de155a950`)
   **Context:** aning the token price increases as more users purchase it. The launch of tokens like RIF (representing Rifampicin) and URO (representing Urolithin A) coincided with a meme token frenzy in the crypto market, driving their prices higher. This price surge unintentionally brought widespread attention to DeSci. Ironically, it was not DeSci’s essence but the speculative rise in token prices that ignited the current wave of interest in DeSci. [MISSING IMAGE] (Source: Kaito) Consequently, DeSci became o

2. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `4923d113c0ed4a25`)
   **Context:** in journals outside the top tier offer incremental improvements rather than transformative insights. While it’s true that modern science has become highly specialized, making groundbreaking discoveries more challenging, centralized funding systems make the problem worse by further discouraging innovative research. This systemic preference for incremental work acts as yet another obstacle to revolutionary advancements in science. [MISSING IMAGE] (Source: Nature) Some researchers even manipulate d

3. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `bbd886fec471a76b`)
   **Context:** orage solutions, community platforms, and identity systems that can be readily integrated into DeSci projects. The best way to understand DeSci is to explore its ecosystem projects and examine how they address structural issues in modern science. Let’s look closely at some of the prominent projects within the DeSci ecosystem. An overview of the DeSci ecosystem [MISSING IMAGE] (Source: ResearchHub) Funding & IP Molecule [MISSING IMAGE] <em class="italic" style="white-space: pre-wrap;"

4. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `1bc72d5d5fcbfdd4`)
   **Context:** positively impacts Alzheimer’s disease research. Artan Bio : Artan Bio focuses on tRNA-related research. It received $91,300 in funding from the VitaDAO community through Molecule’s IP-NFT framework. Bio Protocol [MISSING IMAGE] (Source: Bio.xyz) Bio.xyz is a curation and liquidity protocol for DeSci that is comparable to an incubator supporting BioDAOs. The goals of Bio.xyz are: Curation, creation, and acceleration of new BioDAOs funding science on-chain. Perpetual funding and liquidity for Bio

5. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `c43e31754f655b2d`)
   **Context:** ure> Hubs archive preprint papers categorized by field. This section contains all papers in open access, allowing anyone to read the full content and engage in discussions. Lab Notebook The Lab Notebook is a collaborative online workspace where multiple users can co-author papers. Like Google Docs or Notion, this feature allows seamless publishing directly on ResearchHub. RH Journal [MISSING IMAGE] (Source: ResearchHub) RH Journal is ResearchHub's in-house journal. It boasts an efficient peer-re

## designing-cross-l2-interoperability-standards-the-impact-of-shared-resources

1. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `c6bbe9aeb367b630`)
   **Context:** >As observed on L2Beat, Layer 2 (L2) solutions are growing rapidly. Currently, 126 L2s are already live or about to launch, compared to just 90 a month ago. The narrative around L2s is validated, as more users have shifted their activities to L2s, escaping the high transaction fees on Ethereum L1, which can easily exceed double digits in USD. This shift has led to a flourishing L2 ecosystem, and everything seems to be progressing in the right direction.. [MISSING IMAGE] However, this "honeymoon

2. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `96fddd55775ff1e1`)
   **Context:** For example, as with current bridges, users need to use the shared liquidity in the bridge to complete the swap of chain assets, which is the bridge's shared resource. This sharing mechanism not only enhances collaboration within the ecosystem but also lays a solid foundation for the growth of cross-L2s systems. The evolution of modular design: From separation to collaboration [MISSING IMAGE] Modular blockchains have emerged as a significant trend in blockchain design in recent years. The core i

3. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `c4fe203558fdb955`)
   **Context:** ti-chain ecosystem. Now let's adopt a top-down system analysis approach to illustrate the various ways shared resources are utilized in the Ethereum ecosystem and how they impact inter-chain interoperability (interop). To make this more concrete, let us consider a specific transaction scenario: a user wants to burn 10 USDT on Arbitrum and then mint 10 USDT on Mantle. Shared settlement [MISSING IMAGE] As we know, all Ethereum L1 smart contracts inherently share Ethereum's global state, achieving

4. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `a4675e0cec4098eb`)
   **Context:** the transaction, once submitted to Ethereum L1, does not need to wait for a finalized state. Mantle can immediately retrieve the Merkle proof of the state transition and execute the mint operation. While this process is still asynchronous, it significantly reduces the time required to wait for transaction finalization, greatly improving the efficiency of cross-L2 operations and the overall user experience. Shared sequencing [MISSING IMAGE] Would the situation change if we shared more resources?

5. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `7f127f6e7b752adf`)
   **Context:** fundamentally improve the level of interop. We still need to wait for the transaction on Arbitrum to finalize before executing the corresponding transaction on Mantle. This dependency on the synchronization of transaction results is an unavoidable requirement in current cross-chain interoperability designs, especially when the integrity and consistency of state transitions must be preserved. Shared data availability [MISSING IMAGE] What would happen if we expanded the scope of shared resources f

6. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `64c5d91cf89ff4cc`)
   **Context:** h Rollup ecosystem has established its own trust mechanism. However, when users need to execute transactions simultaneously on multiple heterogeneous Rollups (for example, depositing assets on Mantle and triggering lending on ZKSync), coupling different Rollups' STF logic to achieve cross-chain atomicity remains an insufficiently solved challenge. Settlement time differences between the two can cause cross-chain operations to deadlock. [MISSING IMAGE] Source: https://l2beat.com/scaling/finality

7. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `5e9f771edd306f2d`)
   **Context:** ugh introducing bonding. To further accelerate the "soft confirmation" of cross-L2 transactions, a Fast Finality Committee can be set up within the protocol. These committee members provide signature endorsements for transactions within a short time, allowing transactions to receive "soft confirmation" within seconds to minutes. Vitalik’s perspective on cross-L2 standards [MISSING IMAGE] Source: https://x.com/VitalikButerin/status/1820412635244081471 In response to the current issues facing the

8. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `2935e2e4098b52e0`)
   **Context:** -standards">Phase 1 - combining existing EIPs to develop interoperability standards Development of cross-L2 communication standards The starting point for all transactions is how do we identify and differentiate our wallets? As we know, all EVM networks share the same address format, which often leads to asset losses when users mistakenly select the wrong chain. [MISSING IMAGE] Vitalik's Asset Losses on Polygon Due to Network Selection Errors EIP-3770 addresses this issue by proposing a standard

9. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `3e0101559b462798`)
   **Context:** lows me to declare: "I will provide assets from the current L2 to anyone who provides sufficient funds for me on another L2." The truly fascinating part of ERC-7683 lies not just in the dialogue standard itself but in its flexibility, which unlocks limitless future possibilities. We can draw several questions from this concept: - &nbsp; Who provides the funds for me? &nbsp;&nbsp;&nbsp;&nbsp; [MISSING IMAGE] Source: https://x.com/knwang/status/1818644641312366608 &nbsp;&nbsp;&nbsp;&nbsp;This coul

10. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `2ff1a53d28276357`)
    **Context:** has provided the assets I need? &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;This question introduces the modular design narrative for generalized verification services. Such services are often complemented by messaging protocols to provide customizable verification for cross-chain dApps. Examples include LayerZero's Decentralized Verifier Network (DVNs) and Hyperlane's Interchain Security Modules (ISMs) &nbsp;&nbsp;&nbsp;&nbsp; [MISSING IMAGE] We've even seen a new modular design for interop! Source: Modular

11. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `6ef91ef585cd7ea8`)
    **Context:** iness . Light clients do not need to store the entire blockchain's data. Instead, they verify off-chain state using block headers or proofs. &nbsp;ERC-3668 aligns closely with these functionalities. ERC-3668 allows off-chain services to submit data securely to on-chain contracts using Merkle proofs or zkSNARKs and contracts verify the authenticity of off-chain data using these proofs, mirroring the logic of light clients. [MISSING IMAGE] Source: https://eips.ethereum.org/EIPS/ERC-3668 Thus, ERC-

12. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `39d72aff595a8b20`)
    **Context:** 668 to store ENS data on L2 while allowing users to seamlessly resolve this data on Ethereum L1. This approach significantly reduces costs while maintaining minimal trust assumptions for data retrieval. Linea’s implementation closely follows ERC-3668’s native design. For instance, if a user owns the domain `abc.linea.eth`, the address it is bound to is invisible to L1 dApps but can be retrieved via ERC-3668. The workflow is as follows: [MISSING IMAGE] Source: https://docs.linea.build/get-started

13. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `09de98e507612491`)
    **Context:** core EIP designs mentioned earlier, we can try to combine them to create a complete cross-L2 solution.&nbsp; Imagine this scenario: a user wants to transfer 1000 USDT from Arbitrum to Mantle and use it to buy ETH at a price of 3000 USDT. While this might sound simple, it actually involves complex multi-chain interactions and state synchronization. Let’s walk through how this process can be achieved step by step. [MISSING IMAGE] Source：https://www.mantle.xyz/blog/developers/building-efficient-cro

14. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `be64a98499efd950`)
    **Context:** minimal intrusion into existing systems while establishing a unified set of norms. However, while Phase 1 provides the fundamental capabilities for cross-chain interaction, there is still significant room for improvement in terms of user experience (UX). To achieve a better UX, we can introduce additional designs and functionalities. Improving the cross-L2 sending functionality [MISSING IMAGE] Source: https://x.com/VitalikButerin/status/1849942054010552774 In previous Cross-L2s communication sta

15. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `46b81122777d7e09`)
    **Context:** nd inefficiencies. To address these challenges, the introduction of a Keystore component has emerged as a potential solution. This public component is designed as a unified platform for managing and synchronizing account states across L2s. With such a system, users can update their keys and account information in one hub location, and these changes are then automatically synchronized across all relevant blockchains and L2 networks. [MISSING IMAGE] While we won’t delve deeply into the design of K

16. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `5fac88f07adfe34c`)
    **Context:** eRoot`. RIP-7728 assumes that L2s can reliably and consistently access the L1 state root. This is where the L1Blocks system contract introduced by OP Stack plays a role: it maintains the latest block information synchronized from L1 to L2, including block hashes and state roots. L1SLOAD combines the storage key with the state root to directly read data from L1’s state tree. This is why specifying the storage key is essential for L1SLOAD’s implementation. [MISSING IMAGE] That said, we must also c

17. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `3b3ad7b20bea29bc`)
    **Context:** ts will not be elaborated here. Referencing Noah Citron's presentation, light clients can be simplified into two parts: CL (Consensus Layer) and EL (Execution Layer). When a user sends a query to the light client, it first retrieves block headers and uses the state root to obtain Merkle proofs for all states. At this point, the user only needs to request data and proofs from any untrusted provider to verify and obtain trustworthy data. [MISSING IMAGE] Source: https://www.youtube.com/watch?v=SrZB

18. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `47751fcd6a85326c`)
    **Context:** 7M The main limitation of light clients lies in their insufficient support for L2s. Unlike L1, L2 lacks robust mechanisms to ensure the validity of block headers. L2 states are submitted to L1 by sequencers, but L1 validators cannot directly verify L2 block inputs and state transition functions (STF). Thus, L2 requires additional validation layers or mechanisms to ensure the correctness of its states. [MISSING IMAGE] Source: https://www.youtube.com/watch?v=SrZBfwnjf7M To address this, Helios has

19. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `17dea5eb24260da4`)
    **Context:** we can utilize the sequencer to provide such validity guarantees by having the sequencer sign the blobs. Of course, this security guarantee is very low and places too much trust in the sequencer, so we can place certain restrictions on the sequencer through staking and slashing mechanisms. Another approach is to still rely on Ethereum L1, but achieve effects like SSF by introducing organizations such as fast finality committees. [MISSING IMAGE] Source: https://www.youtube.com/watch?v=SrZBfwnjf7M

20. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `7fe5110c50410fb2`)
    **Context:** able security, so we can still enhance security through stake/slash mechanisms. Beyond this, we can also utilize TEE to obtain trusted output, which also provides very low latency while achieving decent security. Designs like fraud proofs can provide high security, but such dispute games introduce higher latency and system complexity. The zk approach can achieve good security guarantees, but comes with very high latency and system complexity. [MISSING IMAGE] Once these two Gadgets are optimized

21. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `cf4a4465e06d41e4`)
    **Context:** ently generates and submits its own ZKP, the cost of verifying these proofs on L1 can be extremely high. This issue becomes even more pronounced when multiple L2s states need to be verified simultaneously, as computation and storage costs quickly escalate. A natural optimization is to use Aggregate Proofs, which compress multiple ZKPs into a single proof, significantly reducing verification costs on both computation and storage fronts. [MISSING IMAGE] Source: https://research.2077.xyz/the-state-

22. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `dd71e914febeac48`)
    **Context:** input identifiers to identify cross-Rollup transaction sources and data. These identifiers can be cryptographically verified through execution results (such as block headers, state roots) submitted to L1 by the source Rollup. Building on this, "Settlement Time Validation" is performed, which means synchronously validating "cross-Rollup messages or cross-Rollup links" at settlement time. Here we can use two different settlement methods: [MISSING IMAGE] Source: https://github.com/polymerdao/ERCs/b

23. **Alt:** _none_
    **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `f4e77ab7efa7ca62`)
    **Context:** its its own state and "cross-chain links pending verification," requiring results to be dependent on each other across the series of Rollups to complete the entire settlement. This ensures that all cross-L2 operations are fully protected by L1 security at "final settlement time." This also avoids the centralization issues of traditional multisig bridges. The ticker is ETH, the north star as well [MISSING IMAGE] Ethereum’s Rollup-Centric strategy has initially achieved the expansion of the multi-

## erc-7699-erc-20-with-transfer-reference-extension

1. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `30913b9ba44e0ba1`)
   **Context:** provides two additional events: Transfer and Approval . Essentially, it implements an API for tokens within smart contracts. ERC-20 provides: Transferring tokens from one account to another, Getting the current token balance of an account, Getting the total supply of the token available on the network, Approve whether a third-party account can spend the token amount from an account. [MISSING IMAGE] ERC-7699 improves ERC-20 with some additions in transfer and transferFrom methods. Here is an over

2. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `8e33057b80f2cff1`)
   **Context:** transfer : Includes an identifier for the amount of tokens, an identifier for the target address, and an event called Transfer . It checks if identifiers fulfill certain criteria for success. transferFrom : Includes identifiers for the amount of tokens and the target address, and an event called Transfer . It can allow a contract to transfer tokens on your behalf and/or to charge fees. [MISSING IMAGE] Introduction to ERC-7699: A standard to ERC-20 improvement with transfer reference extension ER

## futures-of-ethereum-ii-improving-censorship-resistance

1. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `e57e9a7654f4097c`)
   **Context:** ock auctions. As a result, competition among builders diminishes over time, leading to an oligopolistic structure. Today, approximately 90% of Ethereum blocks are built through MEV-Boost, with just two entities—Beaverbuild and Titan Builder—constructing 95% of these blocks. This concentration raises concerns about censorship resistance, transaction fairness, and the long-term decentralization of Ethereum's block production.&nbsp; [MISSING IMAGE] (MEV-Boost slot share | Source: &nbsp;MEV-Boost pi

2. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `102df76c8d52e26d`)
   **Context:** the 12-second N-1 slot, after which the committee can no longer add to the list. Having received these lists via the P2P network, the builder for block N must include them while constructing the block. Shortly after the start of the N slot, the block is delivered to the proposer. Validators verifying block N compare the transactions in the Inclusion Lists they received earlier with those included in block N to ensure compliance. [MISSING IMAGE] (Architecture of FOCIL | Source: &nbsp;EIP-7805 ) A

3. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `f03a620d36f2d024`)
   **Context:** osystem. Proposer timing games Ethereum’s relatively long 12-second block time introduces an interesting dynamic called timing games, where proposers delay block publication to maximize MEV profits. The MEV available in a block generally increases linearly over time. Proposers can delay block propagation to maximize their MEV, publishing just before they risk rejection by the next proposer. [MISSING IMAGE] (Amount of bid vs. block receiving time | Source: &nbsp;Time is Money: Strategic Timing Ga

4. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `7af6790f10a885d3`)
   **Context:** poser delay block publication within a single slot (12 seconds)? According to Ethereum's protocol specifications, for the next proposer to consider the previous block valid, the block must receive votes from 40% of the validators (attesters) assigned to the previous slot's committee. On the current Ethereum mainnet, the point at which 40% of validator votes are received occurs approximately 3.8 seconds into the slot.&nbsp; [MISSING IMAGE] (Distribution of Attestations first seen timing | Source:

5. **Alt:** _none_
   **Legacy source:** lh7-rt.googleusercontent.com (fingerprint: `a2677ac7acbbf83b`)
   **Context:** lidators (which is the same as the size of one blob). The chart below illustrates how long it takes for a transaction to be included in the chain, depending on the percentage of honest validators in the IL committee. Even if only 15% of validators in the committee are non-censoring, transactions can still be included immediately. This demonstrates how a small committee of 16 validators can achieve efficient censorship resistance. [MISSING IMAGE] (Expected slots until inclusion per number of hone
