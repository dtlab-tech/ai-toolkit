## 0.1.4 (2026-07-21)
## [0.29.4](https://github.com/dtlab-tech/ai-toolkit/compare/v0.29.3...v0.29.4) (2026-12-15)


### Bug Fixes

* **requirements:** traceability in req/traceability.json; a second table no longer breaks the AC check ([0e30fb8](https://github.com/dtlab-tech/ai-toolkit/commit/0e30fb8520b9e79ca5d7ffd0880cc69dc0cf3979))
* **requirements:** traceability in req/traceability.json; a second table no longer breaks the AC check ([61c764b](https://github.com/dtlab-tech/ai-toolkit/commit/61c764bda8b7d5ef958b6794452f66f2703adadb))

## [0.29.3](https://github.com/dtlab-tech/ai-toolkit/compare/v0.29.2...v0.29.3) (2026-12-15)


### Bug Fixes

* **work-breakdown:** a chat reply is never saved as a task detail, and a blocking finding gets one repair round ([42ad8fd](https://github.com/dtlab-tech/ai-toolkit/commit/42ad8fda0dc1847dd2200d846a0d424d7e9a697b))
* **work-breakdown:** a tagged fence or an alternative marker no longer drops a task's verification commands ([0ef7ff8](https://github.com/dtlab-tech/ai-toolkit/commit/0ef7ff8544f7eb4fe8c2c576f6582bc5d2cc9baf))
* **work-breakdown:** INFRA acceptance criteria, task detail guard with repair, tolerant verification parsing ([8490617](https://github.com/dtlab-tech/ai-toolkit/commit/8490617d72f741b9f4ac764a5be5b8dca4b86af3))
* **work-breakdown:** INFRA acceptance criteria, task detail guard with repair, tolerant verification parsing ([2dc3248](https://github.com/dtlab-tech/ai-toolkit/commit/2dc3248c7e24786acbe6f64d2a453e2e51aada5c))
* **work-breakdown:** the INFRA phase may carry acceptance criteria ([40b2427](https://github.com/dtlab-tech/ai-toolkit/commit/40b24271af420715a98148454fdc293878723d64))

## [0.29.2](https://github.com/dtlab-tech/ai-toolkit/compare/v0.29.1...v0.29.2) (2026-11-16)


### Bug Fixes

* **executor:** a blocked task no longer leaves its uncommitted work in the worktree ([94a0c6d](https://github.com/dtlab-tech/ai-toolkit/commit/94a0c6d3dcb702ce4f275f8f0f3e825d1f98ea95))
* **executor:** add executor release-lease to free the lease of a dead run ([0770313](https://github.com/dtlab-tech/ai-toolkit/commit/0770313cd3959389e8f24a22910092f97c84797d))
* **executor:** environment errors, blocked-task cleanup, release-lease, measured cost, phase review and work breakdown verification ([76c3eb8](https://github.com/dtlab-tech/ai-toolkit/commit/76c3eb81264ed001eb6990da4eb8a0daa483921f))
* **executor:** environment errors, blocked-task cleanup, release-lease, measured cost, phase review and work breakdown verification ([ddbec92](https://github.com/dtlab-tech/ai-toolkit/commit/ddbec92d9c11d76a747137f9e8d9f9346f4115c4))
* **executor:** executor status reports the measured cost of the run ([2d8c3e6](https://github.com/dtlab-tech/ai-toolkit/commit/2d8c3e6371f947d0dfe2f8428297815c5f863bf4))
* **executor:** phase review shows the whole phase and the operator can accept a false FAIL ([d0b9b64](https://github.com/dtlab-tech/ai-toolkit/commit/d0b9b649192bb6c20a34a0fe15fade512fb4a629))
* **executor:** re-resolve a vanished claude executable and pause without consuming an attempt ([2e0a89b](https://github.com/dtlab-tech/ai-toolkit/commit/2e0a89b2d9d42142a84783d1d1a2b2f28d6cdb4b))
* **executor:** record the commit a skipped task was found satisfied at ([faf35b2](https://github.com/dtlab-tech/ai-toolkit/commit/faf35b246daaa825641e1509d8b550264e5bafd5))
* **work-breakdown:** require a verification command that can fail before the deliverable exists ([5526700](https://github.com/dtlab-tech/ai-toolkit/commit/55267006e8150497dcb22e4c3d356d8f3fbf11b5))
* **work-breakdown:** warn when a task's verification may already pass because an earlier task creates its target ([934015b](https://github.com/dtlab-tech/ai-toolkit/commit/934015b7d146034b4f7e0c4c9fff981ddb059eef))

## [0.29.1](https://github.com/dtlab-tech/ai-toolkit/compare/v0.29.0...v0.29.1) (2026-11-12)


### Bug Fixes

* **cli:** a project's own skill, agent or command is not a toolkit installation ([ece54c5](https://github.com/dtlab-tech/ai-toolkit/commit/ece54c5d508ce7db7d95a1a67a9bc816208c6c2a))
* **cli:** a project's own skill, agent or command is not a toolkit installation ([ab8d6be](https://github.com/dtlab-tech/ai-toolkit/commit/ab8d6be0f267e98d68eadbfcd750457192be5b6d))

## [0.29.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.28.0...v0.29.0) (2026-11-12)


### Features

* add accept and reject outcomes to implement-feature Step 1a ([0cd6be2](https://github.com/dtlab-tech/ai-toolkit/commit/0cd6be2ca8bf13c628ff984d66d39ecc258d073d))
* add apply call with accepted proposal to Step 1a accept ([0c8c13f](https://github.com/dtlab-tech/ai-toolkit/commit/0c8c13f002d4fcfe0fc5c0a7d998825991914358))
* add apply failure and rollback reporting to Step 1a ([748bdfc](https://github.com/dtlab-tech/ai-toolkit/commit/748bdfc0eee9d15750f37f7948d270a210310403))
* add check-size command scaffold with skipped status (US-01-TASK-BE-01) ([e23bd00](https://github.com/dtlab-tech/ai-toolkit/commit/e23bd00fe950a43cc60f5e2b0f96180ed2c3ed31))
* add check-size threshold comparison and status precedence ([dacf8a4](https://github.com/dtlab-tech/ai-toolkit/commit/dacf8a48ed8a0c59b16940ff20593648b06f8e3f))
* add deterministic use-case block grouping to check-size proposal ([83eeb41](https://github.com/dtlab-tech/ai-toolkit/commit/83eeb415b2222f147f56bb7fd3ac2f3d78981a45))
* add guarded check-size result parser to pm-phase1 (US-01-TASK-BE-07) ([76aa475](https://github.com/dtlab-tech/ai-toolkit/commit/76aa47595122758d310d048316f810d677db7c80))
* add proposal edit loop to implement-feature Step 1a ([bac8545](https://github.com/dtlab-tech/ai-toolkit/commit/bac85454d950b44f3a4dd2315aaf62f1a0da8e64))
* add Step 1a split checkpoint branches for passed, skipped and unavailable (US-02-TASK-BE-04) ([3c9082c](https://github.com/dtlab-tech/ai-toolkit/commit/3c9082c7bcf941fdfbe1b60d0cc1c6201ac4829d))
* assign components and fill child fields in measured proposal ([f59c490](https://github.com/dtlab-tech/ai-toolkit/commit/f59c490f266cc055992d7e8fd6d7f199352396d1))
* attach measured proposal envelope to check-size result ([e096992](https://github.com/dtlab-tech/ai-toolkit/commit/e096992a9e6c065971d689937867c1fb13ea0781))
* compute estimated phases from build order depth in check-size ([444b9e3](https://github.com/dtlab-tech/ai-toolkit/commit/444b9e37df771471543a0806be30d8c16bd26203))
* document fresh-run retry and unanswered proposal in Step 1a ([85fdde6](https://github.com/dtlab-tech/ai-toolkit/commit/85fdde6045a03db6433f23bc1a37bcb61f0004cf))
* **feature-split:** measured size check at Gate 1 with a split proposal (FTR-037) ([2d8cbbf](https://github.com/dtlab-tech/ai-toolkit/commit/2d8cbbfe5e2f5d5b56aec011659ac9763cd34837))
* **feature-split:** measured size check at Gate 1 with a split proposal (FTR-037) ([9bc6a2a](https://github.com/dtlab-tech/ai-toolkit/commit/9bc6a2aaf708706a3bc55d46699d2563ce31fb60))
* hook check-size into pm-phase1 and return split_checkpoint (US-01-TASK-BE-08) ([4a8c23f](https://github.com/dtlab-tech/ai-toolkit/commit/4a8c23f756637ab77e9675476494e6a6dc8edcf1))
* map depth-0 components to shared foundation child in proposal ([d813ddd](https://github.com/dtlab-tech/ai-toolkit/commit/d813ddddbf081c64311e34a6d8080df028f207c6))
* measure component table rows in check-size ([51b3d2b](https://github.com/dtlab-tech/ai-toolkit/commit/51b3d2ba7228dd796e7ba92eef65a8ac67cc0559))
* measure use case and acceptance criteria counts in check-size ([ed2a216](https://github.com/dtlab-tech/ai-toolkit/commit/ed2a2160997ffc84e3464e66221443fbf5ea9717))
* present measured split proposal with derived keywords in Step 1a ([6cb9d5b](https://github.com/dtlab-tech/ai-toolkit/commit/6cb9d5b4510263a21aca9fe4e9bc6c109d31269e))
* report created children and stop parent after apply ([0d98b6f](https://github.com/dtlab-tech/ai-toolkit/commit/0d98b6fbcd9e5bb4bd4b8c52d0ce812a9c5c20e0))
* state edit-then-reject discards edits in Step 1a ([722a366](https://github.com/dtlab-tech/ai-toolkit/commit/722a366f94f4abbff619e52812d6a51012e24e4c))


### Bug Fixes

* **check-size:** the digest on every path, a strict build-order clause, a hook that cannot throw ([2b82c59](https://github.com/dtlab-tech/ai-toolkit/commit/2b82c59d21331da25f4c4566b2067fbc6ed376a3))
* count the Path rows of Section 9 as components and accept the template wording of the build order ([94c0bb4](https://github.com/dtlab-tech/ai-toolkit/commit/94c0bb4c2812765e343e7deff5875d13fbb58505))

## [0.28.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.27.1...v0.28.0) (2026-11-11)


### Features

* add accept split branch to define-feature agent ([557e4a1](https://github.com/dtlab-tech/ai-toolkit/commit/557e4a124a8d42cdc04f40662541ce787d8ce561))
* add check-definition command to feature-split ([5d9fcd2](https://github.com/dtlab-tech/ai-toolkit/commit/5d9fcd281a90e7d329126a3afdffb9a37d782222))
* add decision relay to define-feature skill ([80fcde4](https://github.com/dtlab-tech/ai-toolkit/commit/80fcde4bfce3096f1658e70421369eeaf4f61cff))
* add edit validation loop to define-feature agent ([288ef62](https://github.com/dtlab-tech/ai-toolkit/commit/288ef626ef58653e7a38ea6ba9e6e0bcf0ada7a2))
* add grilling record parsing and definition signal evaluation ([4892a4e](https://github.com/dtlab-tech/ai-toolkit/commit/4892a4e24e4f36cd56d7503e5e8881112033c5f9))
* add late-child apply and reject handling to define-feature agent ([0d62bc4](https://github.com/dtlab-tech/ai-toolkit/commit/0d62bc4eb7891a3a1de6af32c1db4d52754e33ec))
* add late-child duplicate check and derived keywords to define-feature agent ([cab35c1](https://github.com/dtlab-tech/ai-toolkit/commit/cab35c112cd4847476aca159403bb5cff72337e4))
* add late-child epic lookup and status gate to define-feature agent ([7d2f7a4](https://github.com/dtlab-tech/ai-toolkit/commit/7d2f7a427ff23cab53c2dbf73cd7f0cd523ace8b))
* add late-child proposal relay to define-feature skill ([8ba059c](https://github.com/dtlab-tech/ai-toolkit/commit/8ba059ccd5643f200549398218e0eae3974f7d4c))
* add late-child routing to define-feature skill ([a184403](https://github.com/dtlab-tech/ai-toolkit/commit/a184403d647ac356af4264f4982ab82c7dd53bc2))
* add Phase 3a size checkpoint to the define-feature agent (US-01-TASK-BE-02) ([209a7bf](https://github.com/dtlab-tech/ai-toolkit/commit/209a7bf27085a4be065bfdf6324d6f883055c55f))
* add standalone write and register branch to define-feature agent ([90e133f](https://github.com/dtlab-tech/ai-toolkit/commit/90e133f695318578a823ce53ce9fbb42362526f0))
* add validate-proposal command to feature-split ([048981d](https://github.com/dtlab-tech/ai-toolkit/commit/048981d0f37413e313b5f26fb0d67332d99da605))
* defer feature folder and ledger open to write mode ([50a69c0](https://github.com/dtlab-tech/ai-toolkit/commit/50a69c09ec287ce26d2a902d7b18a1c987db8513))
* **define-feature:** size checkpoint and split proposal at feature definition (FTR-036) ([535d710](https://github.com/dtlab-tech/ai-toolkit/commit/535d710ac4632ea7a92093fef09341e97d464b7c))
* **define-feature:** size checkpoint and split proposal at feature definition (FTR-036) ([cbee94a](https://github.com/dtlab-tech/ai-toolkit/commit/cbee94ab58d75bf9e991cea0734efe40f1bcb813))
* handle reject decision in define-feature agent ([5b28fe0](https://github.com/dtlab-tech/ai-toolkit/commit/5b28fe0b608a68d4c2f30e683858a567a74a3062))
* handle skipped and not-flagged results in Phase 3a ([5b80fd2](https://github.com/dtlab-tech/ai-toolkit/commit/5b80fd21e839f8a205e54cf9cb001dc7efbc795c))
* offer retry edit or reject after failed apply in skill ([d4b57d1](https://github.com/dtlab-tech/ai-toolkit/commit/d4b57d16aec99d3382900ebe087e1511b79540ce))
* relay Phase 3a checkpoint proposal in define-feature skill ([666d761](https://github.com/dtlab-tech/ai-toolkit/commit/666d7612de805024bbe9e4c4333a53a239e28e3e))
* report partial apply failure in define-feature agent ([92beb5a](https://github.com/dtlab-tech/ai-toolkit/commit/92beb5a8a2febc95ff506e42ae90733f6d20a8dd))
* return split proposal CHECKPOINT from Phase 3a when flagged ([8220f56](https://github.com/dtlab-tech/ai-toolkit/commit/8220f56a490b260caba979a4afc874cdf39fc8ae))


### Bug Fixes

* **define-feature:** one block contract between the agent and the skill ([81a3aef](https://github.com/dtlab-tech/ai-toolkit/commit/81a3aef91ae36642b25b3dff02756648dce60dfa))
* **define-feature:** refine the late-child, failure and call-form texts ([8721d6d](https://github.com/dtlab-tech/ai-toolkit/commit/8721d6d567ff341fc926e240e8fe1887f76e925f))
* **define-feature:** the parent Summary, the answers layout and the stops of the contract ([c8ce50d](https://github.com/dtlab-tech/ai-toolkit/commit/c8ce50d0be1bde1cd4654d0c219b158f02095a71))
* **define-feature:** validate the confirmed parent values, one owner for a parent edit, answers item shapes ([74bd166](https://github.com/dtlab-tech/ai-toolkit/commit/74bd166ede19484fefc3f0fe7b852bbb8972f975))
* **feature-split:** validate the grilling record and the validate-proposal envelope ([2f60fbb](https://github.com/dtlab-tech/ai-toolkit/commit/2f60fbbba308f9e0d012c7018e5089bb997854b6))

## [0.27.1](https://github.com/dtlab-tech/ai-toolkit/compare/v0.27.0...v0.27.1) (2026-11-09)


### Bug Fixes

* **executor:** write the measured actuals next to the feature documents ([e53fefd](https://github.com/dtlab-tech/ai-toolkit/commit/e53fefd81a7d67304818066d19aae3014af243dc))
* **executor:** write the measured actuals next to the feature documents ([5eff7dd](https://github.com/dtlab-tech/ai-toolkit/commit/5eff7dd25d2cd6069d751824c1f2c26a158ec125))
* **executor:** write the measured actuals next to the feature documents ([7ee1722](https://github.com/dtlab-tech/ai-toolkit/commit/7ee1722c69a89b01caa83dcb346eb5ae9497377f))

## [0.27.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.26.1...v0.27.0) (2026-11-09)


### Features

* add apply proposal shape check and mode detection (US-04-TASK-BE-06) ([84df799](https://github.com/dtlab-tech/ai-toolkit/commit/84df799f90405dd39be22917a248afce2fe0e9f3))
* add apply registry content builder ([06e2c22](https://github.com/dtlab-tech/ai-toolkit/commit/06e2c220fb8bdbee4dab3c66054ccc0cc46b447e))
* add buildProposal ([b41a6eb](https://github.com/dtlab-tech/ai-toolkit/commit/b41a6eb10169152de64f5512a5118b00d43ff29c))
* add child feature.md renderer (US-04-TASK-BE-03) ([2e1f718](https://github.com/dtlab-tech/ai-toolkit/commit/2e1f7189629de2b44cde0319c0e070edd1cf2732))
* add editProposal ([17e0b11](https://github.com/dtlab-tech/ai-toolkit/commit/17e0b1107a6fda75f78eef192c79dfef5dd57891))
* add epic.md renderer with split table (US-04-TASK-BE-04) ([d178521](https://github.com/dtlab-tech/ai-toolkit/commit/d1785210d73ce67cde2977acbda70363bba26649))
* add epic.md row parser and late row insertion (US-04-TASK-BE-05) ([550b401](https://github.com/dtlab-tech/ai-toolkit/commit/550b401acccc9e2c21565fa586351fe3e7c53b0f))
* add feature.md reader for register ([ded8686](https://github.com/dtlab-tech/ai-toolkit/commit/ded8686e510f1903c62f3ee7604d331dab466e9f))
* add initial split apply plan builder ([325eea9](https://github.com/dtlab-tech/ai-toolkit/commit/325eea93d401abe081456a2f6182b17753bf0806))
* add late child apply plan builder ([8319309](https://github.com/dtlab-tech/ai-toolkit/commit/83193091c30bff07a4d7bf2fd74bfb6bfb73983f))
* add next-free child ID allocation helper (US-04-TASK-BE-02) ([af8ee3e](https://github.com/dtlab-tech/ai-toolkit/commit/af8ee3ee9c16430f5e6a714bb7bb5723d1e00157))
* add register function for standalone features ([4879ff8](https://github.com/dtlab-tech/ai-toolkit/commit/4879ff87f2fc9efb7c68130628c928b20a4c1df7))
* add registry entry render and field edit helpers ([186f7cf](https://github.com/dtlab-tech/ai-toolkit/commit/186f7cf7c18aa53e920263fd79b151235f900fb1))
* add registry reader rules to requirements generator agent ([f2c44a6](https://github.com/dtlab-tech/ai-toolkit/commit/f2c44a64ad4ef15f15f33b0f9bda16c444dee2de))
* add registry reader rules to tech-spec generator agent ([69d300e](https://github.com/dtlab-tech/ai-toolkit/commit/69d300e737b0b24cdd69e9da7dfd80cee9877207))
* add staged move and rollback engine ([01d5aeb](https://github.com/dtlab-tech/ai-toolkit/commit/01d5aeb0c33f28c75832fcf046a20ee783373df7))
* connect apply command to facade ([6ed2eaa](https://github.com/dtlab-tech/ai-toolkit/commit/6ed2eaa2693e0fedb2a4a27ef0cdebbc2de486e9))
* **feature-split:** feature split foundation (FTR-035) ([43bafbb](https://github.com/dtlab-tech/ai-toolkit/commit/43bafbb570b451080fbe410ef31e593f005a6a34))
* **feature-split:** feature split foundation (FTR-035) ([ed43d14](https://github.com/dtlab-tech/ai-toolkit/commit/ed43d14ae8f017c8692c7e6bd792e7b5ca48735a))
* wire apply orchestration ([ac225dd](https://github.com/dtlab-tech/ai-toolkit/commit/ac225ddd548fda0a295c55a580b19e30f60cb6a7))
* wire facade register command ([f131292](https://github.com/dtlab-tech/ai-toolkit/commit/f131292e71631f075a32b0236d2e51ffa646803c))


### Bug Fixes

* **agents:** registry reader rules of the generators follow the Gate 1 decisions ([34156c4](https://github.com/dtlab-tech/ai-toolkit/commit/34156c477c05e3b727702a7b7ea52cf4406800ab))
* **feature-split:** fix the findings of the final FTR-035 review ([16544fe](https://github.com/dtlab-tech/ai-toolkit/commit/16544fee4df98e89616a135b22288125a161d655))
* **feature-split:** keep a child's summary through apply; agents find the epic folder by ID or ID-slug ([126c37a](https://github.com/dtlab-tech/ai-toolkit/commit/126c37ab626a52d3e323e57af4fa16aa027c7ca1))
* **feature-split:** refine the remaining review warnings ([d0ffdf4](https://github.com/dtlab-tech/ai-toolkit/commit/d0ffdf44e3afd9fe816aa911ba3ff27bd9ff1195))
* **test:** give workflow-runtime tests a 60 s timeout ([cccf4b3](https://github.com/dtlab-tech/ai-toolkit/commit/cccf4b331968244326046832967ee7aca8f25d04))

## [0.26.1](https://github.com/dtlab-tech/ai-toolkit/compare/v0.26.0...v0.26.1) (2026-11-06)


### Bug Fixes

* **executor:** carry over tasks already completed by an earlier run ([8371e67](https://github.com/dtlab-tech/ai-toolkit/commit/8371e67583f97e996d92e966858c9b2d6214c646))
* **executor:** carry over tasks already completed by an earlier run ([56bffd7](https://github.com/dtlab-tech/ai-toolkit/commit/56bffd70b2c8425e1a11b8514fb7f8be14d57363))
* **executor:** carry over tasks already completed by an earlier run of the feature ([e505617](https://github.com/dtlab-tech/ai-toolkit/commit/e505617bdbbf080d3b578cb1bd7e80f1fc67d971))

## [0.26.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.25.0...v0.26.0) (2026-11-05)


### Features

* **executor:** review once per phase (--review-scope), targeted review, retry feedback, enforced budget ([d4ff9e9](https://github.com/dtlab-tech/ai-toolkit/commit/d4ff9e9649b2e4dfd7aa435cbeb4a6fd6f73cd46))
* **executor:** review once per phase (--review-scope), targeted review, retry feedback, enforced budget ([ba87a93](https://github.com/dtlab-tech/ai-toolkit/commit/ba87a93c4d2716b825e7f559a3b13604381dbf87))
* **executor:** review once per phase (--review-scope), targeted review, retry feedback, enforced budget ([fad1703](https://github.com/dtlab-tech/ai-toolkit/commit/fad17031396e597003fba1f7bedb1d050cac402d))

## [0.25.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.24.9...v0.25.0) (2026-11-04)


### Features

* **agents:** run developer agents on Haiku and the solution review on Sonnet ([8ac8262](https://github.com/dtlab-tech/ai-toolkit/commit/8ac82622b1f9ae69ad694a066944cfb594c4fadd))
* **agents:** run developer agents on Haiku and the solution review on Sonnet ([a2a57ff](https://github.com/dtlab-tech/ai-toolkit/commit/a2a57ffafbb0e68778acd535f69a51541ed8ac6e))
* **agents:** run developer agents on Haiku and the solution review on Sonnet ([fd9504d](https://github.com/dtlab-tech/ai-toolkit/commit/fd9504d5ae40860d89dc60ab55e6abff6e0c3404))

## [0.24.9](https://github.com/dtlab-tech/ai-toolkit/compare/v0.24.8...v0.24.9) (2026-11-03)


### Bug Fixes

* **pm-phase1:** never overwrite a good skeleton with a non-document reply, and repair last-cycle AC traceability once ([8f2f32f](https://github.com/dtlab-tech/ai-toolkit/commit/8f2f32f1852ade4551da62cbac8bc07d8f0c2961))
* **pm-phase1:** never overwrite a good skeleton with a non-document reply, and repair last-cycle AC traceability once ([3038efe](https://github.com/dtlab-tech/ai-toolkit/commit/3038efed641464b93da50377cd834cc1d4a85e48))
* **pm-phase1:** never overwrite a good skeleton with a non-document reply, and repair last-cycle AC traceability once ([784f814](https://github.com/dtlab-tech/ai-toolkit/commit/784f8141fb4afdefe2b2592f9d8b57a4f41207c2))

## [0.24.8](https://github.com/dtlab-tech/ai-toolkit/compare/v0.24.7...v0.24.8) (2026-11-02)


### Bug Fixes

* **pm-phase1:** hand gaps still open after three validation cycles to Gate 1 instead of failing the run ([a57e05a](https://github.com/dtlab-tech/ai-toolkit/commit/a57e05abf61ea3c42a36a92cd190cc3d3a57a39c))
* **pm-phase1:** hand gaps still open after three validation cycles to Gate 1 instead of failing the run ([d759efa](https://github.com/dtlab-tech/ai-toolkit/commit/d759efa9e13d464740698d3b8e01f131e91c848a))
* **pm-phase1:** hand gaps still open after three validation cycles to Gate 1 instead of failing the run ([976aa27](https://github.com/dtlab-tech/ai-toolkit/commit/976aa2724b8e1e2e91293d88bc0581a5fef01f01))

## [0.24.7](https://github.com/dtlab-tech/ai-toolkit/compare/v0.24.6...v0.24.7) (2026-10-30)


### Bug Fixes

* **pm-phase1:** route validator findings to a document by their prefix when the flags are omitted ([7bd9a38](https://github.com/dtlab-tech/ai-toolkit/commit/7bd9a38de571c07d233a5212dfba9213a1b7d562))
* **pm-phase1:** route validator findings to a document by their prefix when the flags are omitted ([f957d72](https://github.com/dtlab-tech/ai-toolkit/commit/f957d726294d2b563e67ba1c3f4e59f9c8d57be4))
* **pm-phase1:** route validator findings to a document by their prefix when the flags are omitted ([e33faef](https://github.com/dtlab-tech/ai-toolkit/commit/e33faefc4488f256e42ec459cefa547f7b5efbf2))

## [0.24.6](https://github.com/dtlab-tech/ai-toolkit/compare/v0.24.5...v0.24.6) (2026-10-29)


### Bug Fixes

* **pm-phase1:** feed validation findings back to the generators and d… ([6fcb46d](https://github.com/dtlab-tech/ai-toolkit/commit/6fcb46d4e0d6d1d9ad8e2bf97313ce23691ce665))
* **pm-phase1:** feed validation findings back to the generators and drop duplicate Related blocks ([86d01df](https://github.com/dtlab-tech/ai-toolkit/commit/86d01dffbaccd9f5b99e3a356cd13e5d902d699b))
* **pm-phase1:** feed validation findings back to the generators and drop duplicate Related blocks ([9411ea5](https://github.com/dtlab-tech/ai-toolkit/commit/9411ea529d8eccdc54abcd4f8f296542b73e14b9))

## [0.24.5](https://github.com/dtlab-tech/ai-toolkit/compare/v0.24.4...v0.24.5) (2026-10-27)


### Bug Fixes

* **pm-phase2:** run the semantic WB validator per phase ([3f279e6](https://github.com/dtlab-tech/ai-toolkit/commit/3f279e6e386eee6c86cea90caec7e5d64b6aa756))
* **pm-phase2:** run the semantic WB validator per phase, not once over the whole breakdown ([62389cb](https://github.com/dtlab-tech/ai-toolkit/commit/62389cbb8fcf70f4019ee83ed9f8a5a99a96dd23))

## [0.24.4](https://github.com/dtlab-tech/ai-toolkit/compare/v0.24.3...v0.24.4) (2026-10-27)


### Bug Fixes

* **pm-phase2:** regenerate a task whose Estimate is stale, not just missing verification commands ([a772767](https://github.com/dtlab-tech/ai-toolkit/commit/a772767a9d960bfe468829651e7ca2cbc7c6a17e))
* regenerate a task whose Estimate is stale, not just missing verification commands ([e9d794b](https://github.com/dtlab-tech/ai-toolkit/commit/e9d794b81575c49e95d0291174964058fafd009b))

## [0.24.3](https://github.com/dtlab-tech/ai-toolkit/compare/v0.24.2...v0.24.3) (2026-10-27)


### Bug Fixes

* don't fail a worker call over a read-only permission denial ([1b4c521](https://github.com/dtlab-tech/ai-toolkit/commit/1b4c5217b42e9c9dcb74c9bbe60f209522644f9c))
* **workflow-control:** don't fail a worker call over a read-only permission denial ([fb283c6](https://github.com/dtlab-tech/ai-toolkit/commit/fb283c6a0f44f56d0ca152bcf84bf81c1ca10125))

## [0.24.2](https://github.com/dtlab-tech/ai-toolkit/compare/v0.24.1...v0.24.2) (2026-10-26)


### Bug Fixes

* **pm-phase1:** make Tech-Spec component identity permanent via a manifest ([642527f](https://github.com/dtlab-tech/ai-toolkit/commit/642527ffd7de4269d663330a02e1f652920a097e))


### Performance Improvements

* bound worker prompt context and stop source-tree exploration ([ebd273b](https://github.com/dtlab-tech/ai-toolkit/commit/ebd273b541fa4adbe34c18fc6172acacc3cb2854))
* **pm-phase1,pm-phase2:** bound worker prompt context and stop source-tree exploration ([801681a](https://github.com/dtlab-tech/ai-toolkit/commit/801681abbcbdff83600ca68c7434729c9cd27be6))

## [0.24.1](https://github.com/dtlab-tech/ai-toolkit/compare/v0.24.0...v0.24.1) (2026-10-24)


### Bug Fixes

* **gaia-generate-work-breakdown-task:** drop stale estimate-as-input contradiction from FTR-032 ([c157277](https://github.com/dtlab-tech/ai-toolkit/commit/c157277847aedb33b69022d76d2b87ed5eb0ff49))
* **pm-phase1:** tolerate a leading conversational preamble before per-item headings ([afe638f](https://github.com/dtlab-tech/ai-toolkit/commit/afe638f6bb138335b34b97b1eda776c77ab0778e))
* tolerate per-item generation preamble + drop stale estimate contradiction in work-breakdown-task agent ([d3438d4](https://github.com/dtlab-tech/ai-toolkit/commit/d3438d4bde7f29b12b12ba589903f951a6c2bf10))

## [0.24.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.23.2...v0.24.0) (2026-10-22)


### Features

* **pm-phase2:** split WBS skeleton generation into phase enumeration + per-phase task generation (FTR-033) ([762684c](https://github.com/dtlab-tech/ai-toolkit/commit/762684c64aac4b3c9c9138cb6620d3c7d26146c9))
* **pm-phase2:** split WBS skeleton generation into phase enumeration + per-phase task generation (FTR-033) ([a817707](https://github.com/dtlab-tech/ai-toolkit/commit/a817707e7a6aaf7f9b09d51235659ef68435cd49))

## [0.23.2](https://github.com/dtlab-tech/ai-toolkit/compare/v0.23.1...v0.23.2) (2026-10-22)


### Bug Fixes

* **pm-phase2:** bound the WBS skeleton call's own Tech-Spec exploration ([6bca6b5](https://github.com/dtlab-tech/ai-toolkit/commit/6bca6b51f4d495b5912434f4ff83bdcefed2d979))
* **pm-phase2:** bound the WBS skeleton call's own Tech-Spec exploration (needsComponentDetail) ([804d2cc](https://github.com/dtlab-tech/ai-toolkit/commit/804d2ccf529e0e441b81f9e814a168a9a005a783))

## [0.23.1](https://github.com/dtlab-tech/ai-toolkit/compare/v0.23.0...v0.23.1) (2026-10-22)


### Bug Fixes

* **task-executor:** disable MSYS argv path-conversion for verification commands ([00d66ee](https://github.com/dtlab-tech/ai-toolkit/commit/00d66eecb94f7b5464c58cbfec33eb1793e82664))

## [0.23.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.22.1...v0.23.0) (2026-10-22)


### Features

* **pm-phase2,task-executor:** shrink WBS skeleton payload, add dispatch evidence, short-circuit already-satisfied tasks (FTR-032) ([1ff9609](https://github.com/dtlab-tech/ai-toolkit/commit/1ff96090811b3ddeea2346fc3425bdae248c6d19))
* **pm-phase2,task-executor:** WBS skeleton weight + dispatch evidence + already-satisfied short-circuit (FTR-032) ([fbfdb00](https://github.com/dtlab-tech/ai-toolkit/commit/fbfdb00f5a2bbd8afb944f5bcd2616ae1b073a1a))

## [0.22.1](https://github.com/dtlab-tech/ai-toolkit/compare/v0.22.0...v0.22.1) (2026-10-21)


### Bug Fixes

* **task-executor:** deterministic split-wbs/ render for planDigest stability ([0afbcba](https://github.com/dtlab-tech/ai-toolkit/commit/0afbcba0b0a6d2e09251acd97f6b22b6cc288ce3))
* **task-executor:** make split-wbs/ in-memory render deterministic for planDigest ([0f500fe](https://github.com/dtlab-tech/ai-toolkit/commit/0f500fe85bff37199601dae2e689f2426a656d6b))

## [0.22.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.21.2...v0.22.0) (2026-10-21)


### Features

* **pm-phase1:** regenerating the Tech-Spec skeleton no longer forces every component to redispatch ([f28173b](https://github.com/dtlab-tech/ai-toolkit/commit/f28173b5dde57f8432eabcb7970af1feeb93711a))


### Bug Fixes

* **atomic-rename:** retry a transient Windows EPERM/EBUSY on rename across every atomic-write site ([737d871](https://github.com/dtlab-tech/ai-toolkit/commit/737d871eb98c7d8ea4015734931e344fcef8798e))
* pm-phase1 AC/Tech-Spec regen, Windows rename retry, task-executor plan parsing & review scoping ([02767d0](https://github.com/dtlab-tech/ai-toolkit/commit/02767d055edea34eb488a46224655199d7c49e43))
* **pm-phase1:** exempt an AC documented in Risks & Mitigations from the orphan-AC check ([a607306](https://github.com/dtlab-tech/ai-toolkit/commit/a60730650016c97d5895432b20120364f3e4db89))
* **task-executor/plan:** parse task-detail anchors on CRLF-line-ended Work Breakdowns ([619764f](https://github.com/dtlab-tech/ai-toolkit/commit/619764ff5b4b1b9e4c2456da96ed3b43235aa74a))
* **task-executor:** execute()/replan() fall back to the split wbs/ directory ([49df349](https://github.com/dtlab-tech/ai-toolkit/commit/49df34902c14f50e8121335700b3fe2f9b32b978))
* **task-executor:** stop misattributing pre-existing uncommitted content to task commits ([04aee6c](https://github.com/dtlab-tech/ai-toolkit/commit/04aee6c8ab953c1a44997bee5842f7f89296c6d9))

## [0.21.2](https://github.com/dtlab-tech/ai-toolkit/compare/v0.21.1...v0.21.2) (2026-10-21)


### Bug Fixes

* **pm-phase2:** read gaia-user-story-template.md via print-asset, not a local-install-relative path ([4913bcf](https://github.com/dtlab-tech/ai-toolkit/commit/4913bcfb71bd37b56d373d340abf9cee17478154))
* read gaia-user-story-template.md via print-asset (global-install compatibility) ([29486d9](https://github.com/dtlab-tech/ai-toolkit/commit/29486d9eeec4ae6ea2abfe02ffba4753addfc9fb))

## [0.21.1](https://github.com/dtlab-tech/ai-toolkit/compare/v0.21.0...v0.21.1) (2026-10-20)


### Bug Fixes

* harden pipeline resilience across four real-world failures (FTR-029) ([ef57862](https://github.com/dtlab-tech/ai-toolkit/commit/ef578623541c084d17aeb6b0f53dba076e5a449e))
* **workflow-control, pm-phase1:** harden pipeline resilience across four real-world failures (FTR-029) ([34a9ec9](https://github.com/dtlab-tech/ai-toolkit/commit/34a9ec9db645d1475e41e0c3875c8431a1ae0fda))

## [0.21.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.20.0...v0.21.0) (2026-10-20)


### Features

* bound the feature-doc validator to the Tech-Spec skeleton (FTR-028) ([80869ce](https://github.com/dtlab-tech/ai-toolkit/commit/80869ced8b8d24ef7b0669fabbb152e8bf243794))
* **pm-phase1, agent-registry:** bound the feature-doc validator to the Tech-Spec skeleton (FTR-028) ([9eb7f72](https://github.com/dtlab-tech/ai-toolkit/commit/9eb7f7222ff80eb2b26815a4f58f923f9ca09f1d))

## [0.20.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.19.2...v0.20.0) (2026-10-19)


### Features

* **pm-phase1, pm-phase2:** resume-safe per-item generation (FTR-027) ([41e021f](https://github.com/dtlab-tech/ai-toolkit/commit/41e021f65aad694c18d51b6a7876e4a83373a4d9))
* resume-safe per-item generation + component fileSlug normalization (FTR-027) ([e7e6b89](https://github.com/dtlab-tech/ai-toolkit/commit/e7e6b89596f267c4954c9be92bc2c4b3de8b9194))

## [0.19.2](https://github.com/dtlab-tech/ai-toolkit/compare/v0.19.1...v0.19.2) (2026-10-19)


### Bug Fixes

* **workflow-control, tech-spec-assembler:** unwrap whole response fences in Markdown documents to prevent content loss ([fe88582](https://github.com/dtlab-tech/ai-toolkit/commit/fe885821bb7b813237a1d53ed827c70e09b6c9d0))
* **workflow-control, tech-spec-assembler:** unwrap whole response fences in Markdown documents to prevent content loss ([358e484](https://github.com/dtlab-tech/ai-toolkit/commit/358e4847fe74c314c3c1158dbeda08669530c1f8))

## [0.19.1](https://github.com/dtlab-tech/ai-toolkit/compare/v0.19.0...v0.19.1) (2026-10-19)


### Bug Fixes

* stop headless workers from Reading their own toolkit templates ([0f2c707](https://github.com/dtlab-tech/ai-toolkit/commit/0f2c7079799cdfb95ab99dcf7333f615a8f49a8e))

## [0.19.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.18.0...v0.19.0) (2026-10-19)


### Features

* make the Work Breakdown pipeline split-source-native (FTR-026) ([9d08a17](https://github.com/dtlab-tech/ai-toolkit/commit/9d08a1743e199534753b6c6d47b855ec7953f032))
* **pm-phase2, ac-task-matrix:** make the Work Breakdown pipeline split-source-native (FTR-026) ([067a8e3](https://github.com/dtlab-tech/ai-toolkit/commit/067a8e369f8a5db72678670bebb62c91c93303d1))

## [0.18.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.17.5...v0.18.0) (2026-10-19)


### Features

* **planning-pipeline:** split Work Breakdown and Requirements generation into skeleton+per-item passes ([f7e7b66](https://github.com/dtlab-tech/ai-toolkit/commit/f7e7b66efe94a860bbd867402a250c5d92d56f4a))
* **pm-phase1/pm-phase2:** split-only document generation with on-demand assembly ([40d8700](https://github.com/dtlab-tech/ai-toolkit/commit/40d87007d2125789c7943348ee4000467bffc882))
* **pm-phase1:** split Tech-Spec generation into skeleton+per-component passes ([a42a83c](https://github.com/dtlab-tech/ai-toolkit/commit/a42a83c9413275888c7e0fa5bfae80a165da3d71))
* **pm-phase1:** tag Tech-Spec File Inventory with AC IDs and extend the traceability matrix ([4a15510](https://github.com/dtlab-tech/ai-toolkit/commit/4a15510c4d2da110445976d1b9586b6d45252c6f))
* **pm-phase2:** render an AC-to-Task traceability matrix at Gate 2 ([d975942](https://github.com/dtlab-tech/ai-toolkit/commit/d9759423771454a8d677f747bc0d4fc1e00de375))
* **templates:** move the FTR-020 doc templates into the toolkit and make generation use them ([de7ffca](https://github.com/dtlab-tech/ai-toolkit/commit/de7ffca19b42ae324d8c8f8460cc9aeda23d8298))
* traceability matrix, template relocation, split-only doc generation (FTR-025) ([bf17caa](https://github.com/dtlab-tech/ai-toolkit/commit/bf17caa1517fa28a4f28b3efb44f7a327661e184))


### Bug Fixes

* **pm-phase1:** host-compute each use case's Related Business Rules/Acceptance Criteria ([507ecfa](https://github.com/dtlab-tech/ai-toolkit/commit/507ecfa94cb8094049a3543dbf44d47c2ea38f80))
* **tech-spec-assembler:** make the component Change/Tests heading scan fence-aware ([90af9ca](https://github.com/dtlab-tech/ai-toolkit/commit/90af9ca0585d3280ee12a97d3f745bae7de5fe69))
* **wb-graph-checks:** scope AC-task validation by a phase's own sourceUC, not its ID ([fab14cb](https://github.com/dtlab-tech/ai-toolkit/commit/fab14cbcb2f4fc180e5b2bb234dad25a5d7a2b61))
* **wbs:** wire the FTR-020 phase-detail template into real WB generation; fix a second sourceUC-drop ([54ed68e](https://github.com/dtlab-tech/ai-toolkit/commit/54ed68e5921e271a8b6ba4c54b0db748303648b1))

## [0.17.5](https://github.com/dtlab-tech/ai-toolkit/compare/v0.17.4...v0.17.5) (2026-10-13)


### Bug Fixes

* **pm-phase1:** detect truncated Requirements/Tech-Spec instead of silently accepting them ([0783fe1](https://github.com/dtlab-tech/ai-toolkit/commit/0783fe1639258ea9701bffc647b9d0a54a85d3cd))
* **workflow-control, pm-phase1:** retry transient API errors; catch truncated Gate 1 docs ([47d4f2c](https://github.com/dtlab-tech/ai-toolkit/commit/47d4f2c47f79ac62b5247b44aac13dd2c80a33ad))
* **workflow-control:** retry worker dispatch on transient CLI/SDK API errors ([d75d02b](https://github.com/dtlab-tech/ai-toolkit/commit/d75d02b866a51ffde51bb276fdf21a60bd38c578))

## [0.17.4](https://github.com/dtlab-tech/ai-toolkit/compare/v0.17.3...v0.17.4) (2026-10-13)


### Bug Fixes

* **workflow-control:** repair unescaped control chars in recovered JSON ([ebeddb5](https://github.com/dtlab-tech/ai-toolkit/commit/ebeddb5465ac988f94bd28d20b7f9dfdd967c2c9))
* **workflow-control:** repair unescaped control chars in recovered JSON ([0ce2466](https://github.com/dtlab-tech/ai-toolkit/commit/0ce24666b6d4d09b25ca71b1ed3b9f0ba7c06d7a))

## [0.17.3](https://github.com/dtlab-tech/ai-toolkit/compare/v0.17.2...v0.17.3) (2026-10-12)


### Bug Fixes

* **execution-ledger:** close PID-reuse gap in lock-staleness liveness check ([4a9a365](https://github.com/dtlab-tech/ai-toolkit/commit/4a9a3652bf8e7844accff46851b2e1286e24c0d7))
* **task-executor:** session-list clutter and PID-reuse lock-liveness gap ([e000a6f](https://github.com/dtlab-tech/ai-toolkit/commit/e000a6faa2e75eac5bb65069eb9b37b102a14cf8))
* **task-executor:** stop every dispatch from cluttering the Claude Code session list ([8676d66](https://github.com/dtlab-tech/ai-toolkit/commit/8676d66157bceeafb7fa225cabeb8a666dbac955))

## [0.17.2](https://github.com/dtlab-tech/ai-toolkit/compare/v0.17.1...v0.17.2) (2026-10-12)


### Bug Fixes

* **am-phase1:** resume already-landed assessor output after a crash ([057916e](https://github.com/dtlab-tech/ai-toolkit/commit/057916e975cca4e98f838000309546bf2ceb8787))
* **cli:** harden installer/CLI crash paths and fix several silent-failure bugs ([f93d18a](https://github.com/dtlab-tech/ai-toolkit/commit/f93d18a04cbea5a8d393102e3125170b170b6ae2))
* **execution-ledger:** retry rename on transient EPERM instead of unlinking destination ([fc07a4c](https://github.com/dtlab-tech/ai-toolkit/commit/fc07a4c1fdad0f953dd38f7027bec96b0b8807c2))
* **gaia-install-toolkit:** resolve self-contradiction on editing settings.local.json ([b385325](https://github.com/dtlab-tech/ai-toolkit/commit/b38532586f4661ef788b1178013991b81ecc0ea5))
* harden workflow gates, CLI installer, and ledger durability ([a9e8b65](https://github.com/dtlab-tech/ai-toolkit/commit/a9e8b6509dea2ead6d63277835254eda8ba3e5e0))
* **pm-phase:** bind Gate 1 approval to doc content, not just its text ([8f5b2f1](https://github.com/dtlab-tech/ai-toolkit/commit/8f5b2f1cbaa9262d1f11c559302b798dedcf4b4f))

## [0.17.1](https://github.com/dtlab-tech/ai-toolkit/compare/v0.17.0...v0.17.1) (2026-10-08)


### Bug Fixes

* **task-executor:** persist the reviewer's raw response on its receipt ([487b267](https://github.com/dtlab-tech/ai-toolkit/commit/487b2676467b72d4f6649c784b9fc6311d7819ac))
* **task-executor:** persist the reviewer's raw response on its receipt ([1ca8491](https://github.com/dtlab-tech/ai-toolkit/commit/1ca8491e81ea35cc27a5f5b9f2b970fe85b1aeef))

## [0.17.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.16.9...v0.17.0) (2026-10-08)


### Features

* **task-executor:** consume replan's carry-over record on start ([f4bdbc1](https://github.com/dtlab-tech/ai-toolkit/commit/f4bdbc1da55a89e82196377a09ed66f274136185))
* **task-executor:** consume replan's carry-over record on start ([ee669fc](https://github.com/dtlab-tech/ai-toolkit/commit/ee669fc83a6eaf248358f4c3bf9087804074192e))


### Bug Fixes

* **tests:** gate replan carry-over test on Windows only ([bd46109](https://github.com/dtlab-tech/ai-toolkit/commit/bd4610949537106734f6a47f40b2925d9a53c621))

## [0.16.9](https://github.com/dtlab-tech/ai-toolkit/compare/v0.16.8...v0.16.9) (2026-10-07)


### Bug Fixes

* **task-executor:** let "skipped" satisfy a downstream dependency ([f00d3c6](https://github.com/dtlab-tech/ai-toolkit/commit/f00d3c68324c0ca7f1d8f965b15288027830fd01))
* **task-executor:** let "skipped" satisfy a downstream dependency ([6b48a61](https://github.com/dtlab-tech/ai-toolkit/commit/6b48a619e64f497b9b93e4a1a0254105eda1b718))

## [0.16.8](https://github.com/dtlab-tech/ai-toolkit/compare/v0.16.7...v0.16.8) (2026-10-07)


### Bug Fixes

* **task-executor:** treat a zero-diff checkpoint as a valid no-op ([a587ee0](https://github.com/dtlab-tech/ai-toolkit/commit/a587ee0a88f24934235f64e9fbc9c395a76001fb))
* **task-executor:** treat a zero-diff checkpoint as a valid no-op ([568e590](https://github.com/dtlab-tech/ai-toolkit/commit/568e590f8359c405561ef7e23ca626ddcecb9b12))

## [0.16.7](https://github.com/dtlab-tech/ai-toolkit/compare/v0.16.6...v0.16.7) (2026-10-07)


### Bug Fixes

* **gaia-generate-work-breakdown:** require tracked placeholder for directory-only tasks ([63d2467](https://github.com/dtlab-tech/ai-toolkit/commit/63d246708508d199a25c9443a93c51c25bbfdf1b))
* **gaia-generate-work-breakdown:** require tracked placeholder for directory-only tasks ([cd60691](https://github.com/dtlab-tech/ai-toolkit/commit/cd60691130a2c54fb40e6cee25da42a48cea68f0))

## [0.16.6](https://github.com/dtlab-tech/ai-toolkit/compare/v0.16.5...v0.16.6) (2026-10-06)


### Bug Fixes

* **task-executor:** drop --permission-prompts, it doesn't exist ([903dea5](https://github.com/dtlab-tech/ai-toolkit/commit/903dea58fba475e3bf5caa83a41723977f6d742e))
* **task-executor:** drop --permission-prompts, it doesn't exist ([9c49c78](https://github.com/dtlab-tech/ai-toolkit/commit/9c49c789f385e88763d606d70bdfd9653e37a948))

## [0.16.5](https://github.com/dtlab-tech/ai-toolkit/compare/v0.16.4...v0.16.5) (2026-10-05)


### Bug Fixes

* **task-executor:** implement the real executor status command ([58710aa](https://github.com/dtlab-tech/ai-toolkit/commit/58710aa5824108355076df697291a39dc8cd22f1))
* **task-executor:** permissions, ledger finalize, review verdicts ([91fedef](https://github.com/dtlab-tech/ai-toolkit/commit/91fedef1e3adb0b8ca64114f786d324e43991d64))
* **task-executor:** restore permission bypass and close ledger activities ([40aa1d5](https://github.com/dtlab-tech/ai-toolkit/commit/40aa1d5ba115a2438b6af66ff26a50956b9dcd3e))
* **task-executor:** surface build/test-driven review FAIL reasons ([09c0052](https://github.com/dtlab-tech/ai-toolkit/commit/09c0052109195d2b2b2f336a7b0fa1a892512787))

## [0.16.4](https://github.com/dtlab-tech/ai-toolkit/compare/v0.16.3...v0.16.4) (2026-10-02)


### Bug Fixes

* **gaia-generate-work-breakdown:** raise model tier from haiku to sonnet ([8b5a206](https://github.com/dtlab-tech/ai-toolkit/commit/8b5a206cfcb4a4dbaeaca88b90d1f58b11c96745))
* **gaia-generate-work-breakdown:** raise model tier from haiku to sonnet ([a0c6f39](https://github.com/dtlab-tech/ai-toolkit/commit/a0c6f3986315a2319ea2f788fff5e8d30fb18c45))

## [0.16.3](https://github.com/dtlab-tech/ai-toolkit/compare/v0.16.2...v0.16.3) (2026-10-02)


### Bug Fixes

* **gaia-generate-work-breakdown:** forbid duplicate tasks and spannin… ([575a9d7](https://github.com/dtlab-tech/ai-toolkit/commit/575a9d702785b31f6d607e90e271fd179c20f58a))
* **gaia-generate-work-breakdown:** forbid duplicate tasks and spanning test phases ([05a2510](https://github.com/dtlab-tech/ai-toolkit/commit/05a25103fb935e260df7740c6e4436e64f471ea4))

## [0.16.2](https://github.com/dtlab-tech/ai-toolkit/compare/v0.16.1...v0.16.2) (2026-10-02)


### Bug Fixes

* **gaia-generate-work-breakdown:** forbid citing an AC outside its owning phase ([525e2ce](https://github.com/dtlab-tech/ai-toolkit/commit/525e2cef928dafb8b80470b572d214b85aecb1dc))
* **gaia-generate-work-breakdown:** forbid citing an AC outside its owning phase ([5376d67](https://github.com/dtlab-tech/ai-toolkit/commit/5376d67a67140d5b46e507f2092e389d362ce723))

## [0.16.1](https://github.com/dtlab-tech/ai-toolkit/compare/v0.16.0...v0.16.1) (2026-10-02)


### Bug Fixes

* **wb-validate:** require groupingRationale only when outputCount &gt; 1 ([e3cb71a](https://github.com/dtlab-tech/ai-toolkit/commit/e3cb71a7f38fbd974c70f3dbdd99223a6aa05048))
* **wb-validate:** require groupingRationale only when outputCount &gt; 1 ([7406fbe](https://github.com/dtlab-tech/ai-toolkit/commit/7406fbe336304c2ebcd012fc6a6b1b4980121a64))

## [0.16.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.15.1...v0.16.0) (2026-10-02)


### Features

* Add FTR-017 and FTR-018 to the Feature Registry with detailed summaries and keywords ([9be5d95](https://github.com/dtlab-tech/ai-toolkit/commit/9be5d95abf934cca91ebde11ade60bda837ea719))


### Bug Fixes

* **workflows:** make structured-output extraction delimiter-agnostic ([0ad511b](https://github.com/dtlab-tech/ai-toolkit/commit/0ad511bfa3892a3c02ff91c9c8256cec5fbdd841))
* **workflows:** make structured-output extraction delimiter-agnostic ([3498c00](https://github.com/dtlab-tech/ai-toolkit/commit/3498c001725d1b5c52039506f79cacda31b1bc4e))

## [0.15.1](https://github.com/dtlab-tech/ai-toolkit/compare/v0.15.0...v0.15.1) (2026-10-01)


### Bug Fixes

* **workflows:** recover ```json structured output wrapped around a ne… ([a96add9](https://github.com/dtlab-tech/ai-toolkit/commit/a96add902195ea0a125e0fbbc9be06126dfbd602))
* **workflows:** recover ```json structured output wrapped around a nested untagged fence ([6e92dd2](https://github.com/dtlab-tech/ai-toolkit/commit/6e92dd28bf96f6e96947b45bcc7c8e54d7cb9c38))

## [0.15.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.14.3...v0.15.0) (2026-10-01)


### Features

* Add isolated parallel task execution and task checkpoints documentation ([e17121f](https://github.com/dtlab-tech/ai-toolkit/commit/e17121fbf118673831634f981294d58e1a665d49))


### Bug Fixes

* **workflows:** never fail-closed inside extractJsonDocument itself ([dd5f0ce](https://github.com/dtlab-tech/ai-toolkit/commit/dd5f0ce07b7145ef73e29479e4282105000cfd42))
* **workflows:** recover JSON worker output wrapped in prose or a code fence ([b7a0d08](https://github.com/dtlab-tech/ai-toolkit/commit/b7a0d0817cf6056893906aacff87b40578c6625b))
* **workflows:** recover JSON worker output wrapped in prose or a code fence ([0dbaece](https://github.com/dtlab-tech/ai-toolkit/commit/0dbaeceb193521c2aca59a15de3762def4881935))

## [0.14.3](https://github.com/dtlab-tech/ai-toolkit/compare/v0.14.2...v0.14.3) (2026-10-01)


### Bug Fixes

* **workflows:** accept a schema-valid &lt;structured_output&gt; text block when the CLI field is empty ([6814d96](https://github.com/dtlab-tech/ai-toolkit/commit/6814d96dd10dc5807b8c20417c5a2767cce05216))
* **workflows:** handle multiple model-chosen delimiters for the structured-output text fallback ([7d97758](https://github.com/dtlab-tech/ai-toolkit/commit/7d977589e10480e6bce66a4ca68a5dbc89b372b1))
* **workflows:** schema-validated text fallback for empty structured_output ([f2bd76f](https://github.com/dtlab-tech/ai-toolkit/commit/f2bd76fcba554c1b30a2c84629bfd2224a721d13))
* **workflows:** schema-validated text fallback for empty structured_output ([daa1411](https://github.com/dtlab-tech/ai-toolkit/commit/daa1411d15c919254ce948a785b31d56e6e4468c))

## [0.14.2](https://github.com/dtlab-tech/ai-toolkit/compare/v0.14.1...v0.14.2) (2026-10-01)


### Bug Fixes

* **workflows:** host persists worker-declared outputs, no Write tool on the agent ([1109fc0](https://github.com/dtlab-tech/ai-toolkit/commit/1109fc0943ad21eedbbf859a185e3a49c654c06d))
* **workflows:** host persists worker-declared outputs, no Write tool on the agent ([56f062c](https://github.com/dtlab-tech/ai-toolkit/commit/56f062c232110d2399d88ee011fa165b43336d12))
* **workflows:** host persists worker-declared outputs, no Write tool on the agent ([7c1b8dc](https://github.com/dtlab-tech/ai-toolkit/commit/7c1b8dca4ba9715809b6417f5081bcca0edb09e3))

## [0.14.1](https://github.com/dtlab-tech/ai-toolkit/compare/v0.14.0...v0.14.1) (2026-09-30)


### Bug Fixes

* **workflows:** make gaia-validate-feature-docs a single-pass, host-owned validator ([2721088](https://github.com/dtlab-tech/ai-toolkit/commit/27210884375c7302cfcf84433d3da3412c857cc1))
* **workflows:** single-pass, host-owned document validator ([2b606fb](https://github.com/dtlab-tech/ai-toolkit/commit/2b606fb2d0df54e244abe473ea81b613eda30537))

## [0.14.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.13.0...v0.14.0) (2026-09-30)


### Features

* **FTR-018:** add agent provenance verification via agents resolve ([27fce79](https://github.com/dtlab-tech/ai-toolkit/commit/27fce7943bda58c546528e839fd83c7c7b2ee1ce))
* **FTR-018:** add checkpoint intent persistence ([27332e3](https://github.com/dtlab-tech/ai-toolkit/commit/27332e3a38ece600af2f3c3964637dc5f09a5607))
* **FTR-018:** add Claude subprocess adapter with result validation ([ddcfcd0](https://github.com/dtlab-tech/ai-toolkit/commit/ddcfcd07de8253465a4faf98805956491457706c))
* **FTR-018:** add commit creation with task trailers ([b11c5af](https://github.com/dtlab-tech/ai-toolkit/commit/b11c5afd995b30c3c8ff136e1449d9c94397e1e7))
* **FTR-018:** add controlled staging with path enumeration ([81cdc26](https://github.com/dtlab-tech/ai-toolkit/commit/81cdc26904191f189eb9aefc5f86941857368db7))
* **FTR-018:** add cooperative and immediate stop modes ([2a410ba](https://github.com/dtlab-tech/ai-toolkit/commit/2a410ba0b28d6fdfa9369b439a10e098a250bdf0))
* **FTR-018:** add DAG validation and cycle detection ([ae08348](https://github.com/dtlab-tech/ai-toolkit/commit/ae0834872f41e339d68a43088c229d6185528d2b))
* **FTR-018:** add evidence evaluation per edge-cases table ([767a9e0](https://github.com/dtlab-tech/ai-toolkit/commit/767a9e040c6600ae6e7ce81816454bde9923c7ea))
* **FTR-018:** add exclusive lease protocol ([68f42d1](https://github.com/dtlab-tech/ai-toolkit/commit/68f42d14b87ac6c2672415307248e5a47fada574))
* **FTR-018:** add executor CLI commands to bin/cli.js ([6b59e65](https://github.com/dtlab-tech/ai-toolkit/commit/6b59e650aebe73b47593c7ee24ed2b803468e53c))
* **FTR-018:** add executor state protocol (store.js) with versioned schema and atomic writes ([f6d989b](https://github.com/dtlab-tech/ai-toolkit/commit/f6d989b42796d8e37099770e2ebc7fa4f282cab3))
* **FTR-018:** add ledger finalizeActivity for executor task completion ([be6187a](https://github.com/dtlab-tech/ai-toolkit/commit/be6187aead37c0ab7caf956be867df45c5db8fae))
* **FTR-018:** add N-limit concurrency control and slot reservation ([6f6cfae](https://github.com/dtlab-tech/ai-toolkit/commit/6f6cfae15d47b6f7f371168bc1ef91db12091236))
* **FTR-018:** add ownership guard for atomic lease transitions ([a2da308](https://github.com/dtlab-tech/ai-toolkit/commit/a2da3080c5bed54e375a5ce1467a2cc01b0482b7))
* **FTR-018:** add plan snapshot with content digest ([512bfbf](https://github.com/dtlab-tech/ai-toolkit/commit/512bfbfa6d097d52f7e913f1be16031dd2f214fa))
* **FTR-018:** add platform qualification guard (Windows-only) ([96c09a0](https://github.com/dtlab-tech/ai-toolkit/commit/96c09a0d00280f8a5893cdaa7bc2a1a190247f9c))
* **FTR-018:** add replan command with approval validation ([094ef1a](https://github.com/dtlab-tech/ai-toolkit/commit/094ef1a683f91f33350feb314d02adcc932a7e66))
* **FTR-018:** add resume and reconcile command logic ([be3d9a0](https://github.com/dtlab-tech/ai-toolkit/commit/be3d9a078b00666db8e9521e7e9c714c58f97554))
* **FTR-018:** add review agent dispatch ([0a463e6](https://github.com/dtlab-tech/ai-toolkit/commit/0a463e6346af977f4bee66bd8b9c443df40112c5))
* **FTR-018:** add sequential executor main loop (execute()) ([32895ad](https://github.com/dtlab-tech/ai-toolkit/commit/32895ad387d509620d143ca03e63d692aa47f102))
* **FTR-018:** add serial integration with dispatch-order sequencing ([9681bb7](https://github.com/dtlab-tech/ai-toolkit/commit/9681bb7c853c4c42644a05e6a37fd424ec5e4c0b))
* **FTR-018:** add stable topological scheduler for task ordering ([63ba632](https://github.com/dtlab-tech/ai-toolkit/commit/63ba632bcccb2ba9996836cf9280e5facec819c6))
* **FTR-018:** add stale lock detection with process liveness ([391295c](https://github.com/dtlab-tech/ai-toolkit/commit/391295c862ac76e4def7ad6d74fcaac6f2cceb69))
* **FTR-018:** add task dispatch orchestration ([429c892](https://github.com/dtlab-tech/ai-toolkit/commit/429c892d9f6d2b1b9c53bb2987a8104775e873f3))
* **FTR-018:** add task-executor module skeleton (index.js) ([339fd57](https://github.com/dtlab-tech/ai-toolkit/commit/339fd5708aa02e55cddc8759be13de05b34aa367))
* **FTR-018:** add verification command executor ([f03a342](https://github.com/dtlab-tech/ai-toolkit/commit/f03a3425144c3d807e30884874f55e5c76ad6e4b))
* **FTR-018:** add Work Breakdown CSV parser and phase mapping ([84830ac](https://github.com/dtlab-tech/ai-toolkit/commit/84830ac35ca02615c628d6bd1a96c7cbc2dcc6ff))
* **FTR-018:** add Work Breakdown Markdown parser (plan.js) ([b26ef0e](https://github.com/dtlab-tech/ai-toolkit/commit/b26ef0e2d949ab4d11278266e67ae8c57565de0c))
* **FTR-018:** document executor CLI contract; fix unreachable exit code 8 ([3e7a02b](https://github.com/dtlab-tech/ai-toolkit/commit/3e7a02bb341dc8e98f964299b54427eedd06a1f2))
* **FTR-018:** integrate executor into implement-feature skill ([24eb4cd](https://github.com/dtlab-tech/ai-toolkit/commit/24eb4cdacb477aeed2008199dbe44b56f29d16ce))
* **runtime:** add deterministic workflow host and owned ledger lifecycle ([aa3c350](https://github.com/dtlab-tech/ai-toolkit/commit/aa3c3503a676c77ff3c76019464a738f8bbc060e))


### Bug Fixes

* **FTR-018:** fix CI failures on Linux (ubuntu-latest / GitHub Actions) ([7054af9](https://github.com/dtlab-tech/ai-toolkit/commit/7054af9eb4f9109063c0254fe29df75fcabe5a4e))
* **workflows:** deterministic workflow control plane and owned ledger lifecycle ([aec810f](https://github.com/dtlab-tech/ai-toolkit/commit/aec810f2b93b2ccbb38034e66c0d25897f621298))
* **workflows:** replace LLM control-plane wrappers with deterministic operations ([603ec2f](https://github.com/dtlab-tech/ai-toolkit/commit/603ec2fd197e3e381362ef2fc974977b45b56798))

## [0.13.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.12.0...v0.13.0) (2026-09-09)


### Features

* add --require-verified operational mode to agents resolve ([c8cf8c1](https://github.com/dtlab-tech/ai-toolkit/commit/c8cf8c1d3db4ccbcf109408a4029381db1b21479))
* add agents cleanup dry-run command ([d773ce2](https://github.com/dtlab-tech/ai-toolkit/commit/d773ce257eb00c988f6218c603a88a9c9df91b86))
* add agents list and diagnostic resolve CLI commands ([0cd71bd](https://github.com/dtlab-tech/ai-toolkit/commit/0cd71bd037ff11a576c69476ebfd22b1d9025711))
* add agents preflight command with fail-closed ledger tracking ([3c16268](https://github.com/dtlab-tech/ai-toolkit/commit/3c1626873997ce205cd68f7f7314431d39cc8e9e))
* add canonical agent registry module with deterministic resolution ([21d5c02](https://github.com/dtlab-tech/ai-toolkit/commit/21d5c028d9c1978952dde234c4241db254383477))
* add computeFileSha256() helper for manifest integrity ([7fdf938](https://github.com/dtlab-tech/ai-toolkit/commit/7fdf9386d189954eafba8d24d229016510a0f127))
* add doctor agents command with comprehensive diagnostics ([ce47a78](https://github.com/dtlab-tech/ai-toolkit/commit/ce47a78cfa67ac44209dfa6cb4d2b8aba36ebf51))
* add ledger CLI facade with whitelisted metadata flags ([f26c6a6](https://github.com/dtlab-tech/ai-toolkit/commit/f26c6a61c83bdca154e4600041025a59a95ce1ff))
* add pm-phaseN:self ledger self-registration with fail-closed lifecycle ([8a04899](https://github.com/dtlab-tech/ai-toolkit/commit/8a048999943bf6b28e9bca7a4be0f659a11d1fec))
* add Tier 1 dispatch guard to implement-feature skill ([5326f5f](https://github.com/dtlab-tech/ai-toolkit/commit/5326f5fd6159a8fce67a01e2b41c1a60e2ad4258))
* add Tier 2 resolution guard to pm-phase workflows ([4f2e4e5](https://github.com/dtlab-tech/ai-toolkit/commit/4f2e4e5d72a57d211b86bc04c44102e1d6d4ef68))
* add WB agent_type inventory, legacy mapping, and rejection guard ([fc4228b](https://github.com/dtlab-tech/ai-toolkit/commit/fc4228b732fbb3e1d3332f3e24750b86108207e0))
* detect observable-scope collisions and add collision tests ([9857004](https://github.com/dtlab-tech/ai-toolkit/commit/9857004118aa0b77a39a9f9f7b1961fb2abcaa4f))
* extend ledger open() with whitelisted metadata and safety invariants ([cbc8cdc](https://github.com/dtlab-tech/ai-toolkit/commit/cbc8cdc600614b8e91daacc737b0e7f8493447f7))
* extend writeManifest() with optional fileHashes parameter ([9583aff](https://github.com/dtlab-tech/ai-toolkit/commit/9583affb26b97348def78b6973f645533c9cdbbe))
* **FTR-017:** deterministic agent resolution and orchestrator guard ([57e1e9b](https://github.com/dtlab-tech/ai-toolkit/commit/57e1e9b42a27937cd06a6cf2d1449f37cfeea4a7))
* **FTR-017:** Phase B completion gate (BE-24) — all 15 agents renamed to gaia-* prefix ([118f6e3](https://github.com/dtlab-tech/ai-toolkit/commit/118f6e3278457f81aea77d0e4a2b95bb661f6b7c))
* **FTR-017:** Phase B rename developer-* and review-solution agents to gaia-* (BE-09..12) ([2ff27e8](https://github.com/dtlab-tech/ai-toolkit/commit/2ff27e86519cfbdb57404c36860ab2ce5e1af7c3))
* **FTR-017:** Phase B rename remaining 11 agents to gaia-* prefix (BE-13..23) ([23ceb1f](https://github.com/dtlab-tech/ai-toolkit/commit/23ceb1f4ab5163c1e05ccdd67f7cd0e771800410))
* hard-stop on missing pm-phase3 and post-return ledger failure ([43e095c](https://github.com/dtlab-tech/ai-toolkit/commit/43e095cfc2f65ea984ae73f687313f9d298502a9))
* record per-file SHA-256 hashes in installer manifest ([26c9d74](https://github.com/dtlab-tech/ai-toolkit/commit/26c9d7448adc05585b2181bf14f5afadca6c72dd))
* remove legacy orchestrator references from runtime assets ([76177e3](https://github.com/dtlab-tech/ai-toolkit/commit/76177e3b7f0d78e470a9898ca37cb1a060575bff))

## [0.12.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.11.0...v0.12.0) (2026-09-04)


### Features

* add atomic temp+fsync+rename ledger I/O primitives ([846e911](https://github.com/dtlab-tech/ai-toolkit/commit/846e9110c7c3df52168649346246eedf9fd9a12f))
* add close() with resume-safe token preservation ([fbd6d3b](https://github.com/dtlab-tech/ai-toolkit/commit/fbd6d3b1114949aa509eb9f244943af1f30e5d0c))
* add deterministic features-root resolution and grammar ([a21b99c](https://github.com/dtlab-tech/ai-toolkit/commit/a21b99c0245a6b7a7010c2a93fc296ac10831fcf))
* add fail-closed corrupt-ledger backup handling ([87c2b06](https://github.com/dtlab-tech/ai-toolkit/commit/87c2b0679e083cc064eb00f9b70f920f9abd4f97))
* add fail() with clear never-opened rejection ([c24226d](https://github.com/dtlab-tech/ai-toolkit/commit/c24226d4f8700ce12233e0dea95ce4cc0542ca40))
* add ledger CLI argument validator ([825d4a7](https://github.com/dtlab-tech/ai-toolkit/commit/825d4a71a05ef14e0ed0e0206bd3efbb624a086d))
* add ledger CLI dispatcher wired to the module ([5658ec5](https://github.com/dtlab-tech/ai-toolkit/commit/5658ec583921ddca663221167f4c0d3c21f4c841))
* add ledger close subcommand with --tokens validation ([ff17cf1](https://github.com/dtlab-tech/ai-toolkit/commit/ff17cf186bae8c4d89225a2d000ce9a2c575ad4c))
* add ledger fail subcommand with fail-closed exit contract ([c71c9ad](https://github.com/dtlab-tech/ai-toolkit/commit/c71c9ad9d9078b35f74955c9b2ae03eb31ac9bdd))
* add ledger open subcommand with fail-closed exit contract ([6aa5c1f](https://github.com/dtlab-tech/ai-toolkit/commit/6aa5c1f301d9fb031ab05b8c0c2d62e0f8ecec3a))
* add ledger skip subcommand with fail-closed exit contract ([5e22856](https://github.com/dtlab-tech/ai-toolkit/commit/5e22856793add03e903653dec47f4a49f8adf6de))
* add O_EXCL lock with owner token and ABA-safe release ([9e4b774](https://github.com/dtlab-tech/ai-toolkit/commit/9e4b774e1c890c1120cf4933e697a5c9c4e497eb))
* add open() operation with JS-generated ISO timestamps ([11f7205](https://github.com/dtlab-tech/ai-toolkit/commit/11f72050c9d033944d568b859576387e8da04253))
* add POSIX shell quoting helper ([bf79da2](https://github.com/dtlab-tech/ai-toolkit/commit/bf79da28100b1a23b1c3e5e7c756074db6dbbf24))
* add resolve-features-root invocable command ([ab64250](https://github.com/dtlab-tech/ai-toolkit/commit/ab642505f8b682caa47b361b899d87ec8b0fa9d6))
* add skip() with atomic create-or-update semantics ([455deaf](https://github.com/dtlab-tech/ai-toolkit/commit/455deaf19f864b33a77f37e0539f2c09619296fa))
* add stale and orphan lock classification ([78fcf85](https://github.com/dtlab-tech/ai-toolkit/commit/78fcf85559af5e632bc760c2f7ef03fd419671ff))
* implement 128-bit collision-resistant operation_id ([926a38a](https://github.com/dtlab-tech/ai-toolkit/commit/926a38aa41e8bc9a216d5b6f365b8174f78ded75))
* scaffold lib/execution-ledger.js public API surface ([ba65c53](https://github.com/dtlab-tech/ai-toolkit/commit/ba65c53fc5e29bd028168de8f8379efd5cefbc01))


### Bug Fixes

* **FTR-015:** stamp real package version in complete-install test fixtures (CI fix) ([c032ded](https://github.com/dtlab-tech/ai-toolkit/commit/c032ded8eb392f60e60ad36d5192b2a2dfe65fff))
* **pm-phase2:** derive featureDir with a separator-agnostic parser ([4ae54ed](https://github.com/dtlab-tech/ai-toolkit/commit/4ae54ed893d253882efa4247ae9d7adccbd60988))
* reclaim stale/orphan locks in _acquireLock (AC-08/AC-26) ([14d0deb](https://github.com/dtlab-tech/ai-toolkit/commit/14d0deb6b25759b912b44980c054ebe99c244f05))
* treat null/0/not_available tokens as unavailable in actuals reader ([7bf2c08](https://github.com/dtlab-tech/ai-toolkit/commit/7bf2c08af2158fe0b9a73bdf7ca6c33cdd673a48))
* treat null/0/not_available tokens as unavailable in pm-phase3 ([505edda](https://github.com/dtlab-tech/ai-toolkit/commit/505eddaf9ed0d63908ddc7f79f0444d5b285a28d))
* **wb-render:** preserve verification commands verbatim in Markdown ([b57e06c](https://github.com/dtlab-tech/ai-toolkit/commit/b57e06cacf99dc4f9c950509c9684eed1ea273fd))
* **wb-render:** render complete authoritative task details ([b696c12](https://github.com/dtlab-tech/ai-toolkit/commit/b696c12e8c7e5f0fb30e0681b2e6123fe8cb2501))
* **wb-validate:** treat escaped pipe (\|) as literal inside table cells ([c604810](https://github.com/dtlab-tech/ai-toolkit/commit/c60481021b5c7f4b6664952200d7022fc9e2767d))

## [0.11.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.10.1...v0.11.0) (2026-08-26)


### Features

* **FTR-015:** Claude source layout and runtime resolution ([b7b60c6](https://github.com/dtlab-tech/ai-toolkit/commit/b7b60c6f7518271696f39d2def778bfec1a514f8))
* **FTR-015:** INFRA-TASK-BE-01 — add lib/asset-catalog.js ([7e3c6f6](https://github.com/dtlab-tech/ai-toolkit/commit/7e3c6f6896cb38161669a85aa802a668ffba3c95))
* **FTR-015:** INFRA-TASK-BE-02 — add resolveClaudeRuntimeAsset() with Phase 0 validation ([c8c9d18](https://github.com/dtlab-tech/ai-toolkit/commit/c8c9d187fdc45dd44ea7d3e488700c83dd62cbef))
* **FTR-015:** US-02-TASK-BE-01 — migrate test files from .claude/scripts/tests/ to tests/ ([31463ae](https://github.com/dtlab-tech/ai-toolkit/commit/31463aef034830094cf2716e5a4610a7a2f61110))
* **FTR-015:** US-02-TASK-INFRA-01 — update jest.config.js testMatch for tests/ location ([8a07197](https://github.com/dtlab-tech/ai-toolkit/commit/8a071975a4faec78c2839bf617eaabbffc784929))
* **FTR-015:** US-02-TASK-INFRA-02 — update package.json test scripts for tests/ location ([43783aa](https://github.com/dtlab-tech/ai-toolkit/commit/43783aaac9f5ba4ed14ea527e6d4897fa8eef7dc))
* **FTR-015:** US-03-TASK-BE-01 — migrate runtime assets to src/claude/ ([2417538](https://github.com/dtlab-tech/ai-toolkit/commit/24175385ffce654531a15d9c3bfc80667d0f50dd))
* **FTR-015:** US-03-TASK-BE-02 — verify migration and fix test paths for src/claude/ ([518bd4a](https://github.com/dtlab-tech/ai-toolkit/commit/518bd4a69dbdea016d121e9cc8540eb6e2d8454e))
* **FTR-015:** US-04-TASK-INFRA-01 — update package.json files[] for src/claude/ ([fa56019](https://github.com/dtlab-tech/ai-toolkit/commit/fa56019aaaf0f8eac54d1050804de6fb1942065b))
* **FTR-015:** US-04-TASK-TEST-01 — add npm-pack-contents regression test ([03b8524](https://github.com/dtlab-tech/ai-toolkit/commit/03b852492fd1e7d8e860c2b70272c665436d3454))
* **FTR-015:** US-05-TASK-BE-01 — update expandMappings to read from asset catalog ([ea5487a](https://github.com/dtlab-tech/ai-toolkit/commit/ea5487a1914cc625bea89aa13132c9c2821b9f05))
* **FTR-015:** US-05-TASK-BE-02 — remove isDistributable and NEVER_COPY, use catalog positive-list ([0325084](https://github.com/dtlab-tech/ai-toolkit/commit/032508472220b29461f2bf3352966bd5eb1fa2cd))
* **FTR-015:** US-05-TASK-BE-03 — add validatePurityGuard() and validate-purity command ([91c7b33](https://github.com/dtlab-tech/ai-toolkit/commit/91c7b3348e68044990a55c631e4bef4ba49cd3c8))
* **FTR-015:** US-05-TASK-BE-04 — add --dry-run flag to install commands ([66dfe71](https://github.com/dtlab-tech/ai-toolkit/commit/66dfe710eb8f067d957b7bde638796f920d970b2))
* **FTR-015:** US-05-TASK-BE-05 — upgrade path with timestamp-prefixed trash directory ([15da88f](https://github.com/dtlab-tech/ai-toolkit/commit/15da88f3bd428b6fbc7187c56b74f543165258e4))
* **FTR-015:** US-05-TASK-INFRA-01 — add toolkit:validate-purity script and prepack hook ([eb31c1c](https://github.com/dtlab-tech/ai-toolkit/commit/eb31c1cca292a8c53f4b714afccfbef63fb4f0cd))
* **FTR-015:** US-05-TASK-TEST-01 — installer-dry-run.test.js; fix moveToTrash.test.js for timestamp paths ([5ef3137](https://github.com/dtlab-tech/ai-toolkit/commit/5ef3137dc1d9377f3f2ce9472e8f8cc3c5856b8c))
* **FTR-015:** US-05-TASK-TEST-02 — add purity-guard.test.js for validatePurityGuard() ([6d683bc](https://github.com/dtlab-tech/ai-toolkit/commit/6d683bc36c0aa0872c108ca6380fedee4bbe8693))
* **FTR-015:** US-06-TASK-BE-01 — add resolve-asset CLI command ([7b9eae7](https://github.com/dtlab-tech/ai-toolkit/commit/7b9eae7ea3d41cb9fbad2594c65c9d8c96d9dec6))
* **FTR-015:** US-06-TASK-BE-02 — add run-asset CLI command ([9bfa324](https://github.com/dtlab-tech/ai-toolkit/commit/9bfa3246c49e8bd9042cf45de5d0cfe6640c0b08))
* **FTR-015:** US-06-TASK-BE-03 — add list-assets CLI command ([24aece4](https://github.com/dtlab-tech/ai-toolkit/commit/24aece429deb2516c362cd6cea0fc15e64d0c2d2))
* **FTR-015:** US-06-TASK-BE-04 — update pm-phase2.js to use ai-toolkit run-asset ([cd858a7](https://github.com/dtlab-tech/ai-toolkit/commit/cd858a74284b150790aae2e85ee6b44212a1d448))
* **FTR-015:** US-06-TASK-TEST-01 — add resolve-asset-cli.test.js ([5ce2d50](https://github.com/dtlab-tech/ai-toolkit/commit/5ce2d505447a7c9dc33217fce1df34c41f588bc6))
* **FTR-015:** US-06-TASK-TEST-02 — add run-asset-cli.test.js ([07d6a66](https://github.com/dtlab-tech/ai-toolkit/commit/07d6a662b60233095e2fe8a6a9ea61314f7b1e17))
* **FTR-015:** US-06-TASK-TEST-03 — add list-assets-cli.test.js ([318d687](https://github.com/dtlab-tech/ai-toolkit/commit/318d68741f70a79ae8e7c4f12f245b1138ea221b))
* **FTR-015:** US-06-TASK-TEST-04 — add E2E resolution.test.js ([0d45550](https://github.com/dtlab-tech/ai-toolkit/commit/0d455505f5bbe7ab95248dda9f0c5b77b4bfd227))
* **FTR-015:** US-06-TASK-TEST-05 — add E2E workflow-facade.test.js ([7384e88](https://github.com/dtlab-tech/ai-toolkit/commit/7384e88e342128025211bb70ce1a256b7ea60fc8))
* **FTR-015:** US-07-TASK-BE-01 — add doctor resolution CLI command ([b1a97a2](https://github.com/dtlab-tech/ai-toolkit/commit/b1a97a2f652244f2bf6bd78b1e10251b6dfe3757))
* **FTR-015:** US-08-TASK-BE-01 — update am-phase1.js Discovery prompt to use list-assets ([f299b68](https://github.com/dtlab-tech/ai-toolkit/commit/f299b6836c6b5a13815f57282f8e476a2de319c0))
* **FTR-015:** US-08-TASK-BE-02 — update install-toolkit.md to delegate to ai-toolkit install ([e9f3cee](https://github.com/dtlab-tech/ai-toolkit/commit/e9f3ceeaf74f410cd0262d83af85f6fa90f53b54))
* **FTR-015:** US-08-TASK-INFRA-01 — add toolkit:dev-install-global script with dry-run preview ([c3519bd](https://github.com/dtlab-tech/ai-toolkit/commit/c3519bdf5cda686cdea62be2e57eebe20659b137))
* **FTR-015:** US-08-TASK-INFRA-02 — git rm --cached personal-config files ([6065f69](https://github.com/dtlab-tech/ai-toolkit/commit/6065f691d7aed4bff1640cce78b5c04dec1d2a56))
* **FTR-015:** US-08-TASK-INFRA-03 — add personal-config files to .gitignore ([60d263a](https://github.com/dtlab-tech/ai-toolkit/commit/60d263a113416713d2a691ea05e9a8e324e08937))
* **FTR-015:** US-08-TASK-INFRA-04 — update AGENTS.md to document src/claude/ as source location ([d4fce96](https://github.com/dtlab-tech/ai-toolkit/commit/d4fce96a626e72bd86c8fa5e71aab329812707bd))
* **FTR-015:** US-08-TASK-INFRA-05 — update docs/reference.md with resolver API and CLI commands ([1a24f7f](https://github.com/dtlab-tech/ai-toolkit/commit/1a24f7f66237db7b81aedcce076af203fae8a53d))
* **FTR-015:** US-08-TASK-INFRA-06 — update docs/installation.md with asset catalog, upgrade path, and dev workflow ([a41bfdd](https://github.com/dtlab-tech/ai-toolkit/commit/a41bfdd4cc783564a684699788695c8aea1094b4))
* **FTR-015:** US-08-TASK-TEST-01 — add am-phase1-static.test.js regression test ([c5e1b13](https://github.com/dtlab-tech/ai-toolkit/commit/c5e1b132f49375bde4bfba7fd22f25066250d61a))
* **FTR-015:** US-09-TASK-TEST-01 — confirm frontmatter tests read from src/claude/ ([d159ec3](https://github.com/dtlab-tech/ai-toolkit/commit/d159ec39c29fc3c5188656e68177660d1cdb8a49))
* **FTR-015:** US-09-TASK-TEST-02 — add no-versioned-assets-in-dot-claude regression test ([b72a695](https://github.com/dtlab-tech/ai-toolkit/commit/b72a695b484af237d23517c7251b9b89e7ac513b))
* **FTR-015:** US-09-TASK-TEST-03 — add no-test-files-in-src-claude regression test ([107f03b](https://github.com/dtlab-tech/ai-toolkit/commit/107f03bbb0864f194e0aedd4abb0a49e4432c9ee))
* **FTR-015:** US-09-TASK-TEST-04 — catalog-equivalence regression test ([f79f331](https://github.com/dtlab-tech/ai-toolkit/commit/f79f3319570ad4436416c56a437d89ba6ff63440))
* **FTR-015:** US-09-TASK-TEST-06 — upgrade-orphan-cleanup regression test ([da1e633](https://github.com/dtlab-tech/ai-toolkit/commit/da1e6330b0745940349d88df8a5c15d939203fac))
* **FTR-015:** US-09-TASK-TEST-07 — full test suite passes (52 suites, 884 tests); commit FTR-015 process artifacts ([d3a99aa](https://github.com/dtlab-tech/ai-toolkit/commit/d3a99aa82c6ea09737c90606d2d9e5555ee29376))


### Bug Fixes

* **FTR-015/P0-1:** shared buildExpectedPayload eliminates installer-resolver catalog mismatch ([af3aae9](https://github.com/dtlab-tech/ai-toolkit/commit/af3aae9114fc7c4f1b98eb9eb5f55a69effec686))
* **FTR-015:** add install --project and install --global as CLI aliases ([d133218](https://github.com/dtlab-tech/ai-toolkit/commit/d1332187da95cbfbddb61c0081201046f78abd65))
* **FTR-015:** add installationMode to manifest and exclude docs from files list ([4c54710](https://github.com/dtlab-tech/ai-toolkit/commit/4c54710efc4214ae0b99e53ee4e558514e1611f1))
* **FTR-015:** add version verification step to toolkit:dev-install-global ([0603db3](https://github.com/dtlab-tech/ai-toolkit/commit/0603db329686141367d2bc9972234407865c4f38))
* **FTR-015:** align list-assets with Tech Spec contract ([6863f82](https://github.com/dtlab-tech/ai-toolkit/commit/6863f82c8aba4aca18850e2f444b7214c64c8268))
* **FTR-015:** call validatePurityGuard() before copy in installLocal and installGlobal ([a51f177](https://github.com/dtlab-tech/ai-toolkit/commit/a51f17794886a731371523e7972a4adf0528c6fc))
* **FTR-015:** correct global install root path to os.homedir() ([fcd0934](https://github.com/dtlab-tech/ai-toolkit/commit/fcd0934aa57752f442f8742031d089e5856ef083))
* **FTR-015:** doctor fully validates manifest.files schema (P1) ([c36ac94](https://github.com/dtlab-tech/ai-toolkit/commit/c36ac94b82452e821f5bb533b0bebd87c19d9e55))
* **FTR-015:** doctor resolution reports PROBLEMATIC on invalid manifest or incomplete install ([fab3cf8](https://github.com/dtlab-tech/ai-toolkit/commit/fab3cf8664a3ebfc559395c3b46dd524d687989e))
* **FTR-015:** doctor verifies catalog, manifest, and filesystem coherence (P1-B) ([0c4957a](https://github.com/dtlab-tech/ai-toolkit/commit/0c4957ac6909fc1c4b713c4f857c00835cb23109))
* **FTR-015:** enforce canonical manifest.files paths via shared primitive (P1) ([cfda757](https://github.com/dtlab-tech/ai-toolkit/commit/cfda757631ceda40a3dd78ee252bb5ee7998483e))
* **FTR-015:** enforce mandatory --project and --category on list-assets (P2) ([ad0618b](https://github.com/dtlab-tech/ai-toolkit/commit/ad0618b627c89862957ebfbd426dc60c6b34944f))
* **FTR-015:** exclude install-toolkit skill from distributed assets ([d22da5b](https://github.com/dtlab-tech/ai-toolkit/commit/d22da5b466c6fd21e3289c1d52060d7c5739dd3c))
* **FTR-015:** post-merge hotfix — manifest, install aliases, list-assets, doctor, purity guard, install-toolkit exclusion ([9554121](https://github.com/dtlab-tech/ai-toolkit/commit/955412139576771a6d83d35e622698b887057e47))
* **FTR-015:** reject rooted/UNC Windows paths; dedup confinement (P1 + Standards) ([f012443](https://github.com/dtlab-tech/ai-toolkit/commit/f012443891ed7fc2f020bdb369cd035586d902fa))
* **FTR-015:** single canonical source for distributable payload (P1-A) ([aec36cf](https://github.com/dtlab-tech/ai-toolkit/commit/aec36cf69a35625243d34eb5748919b44171cb16))
* **FTR-015:** update catalog-equivalence test to account for TOOLKIT_INTERNAL_ASSETS exclusions ([93232e1](https://github.com/dtlab-tech/ai-toolkit/commit/93232e1dd09577d000ec9066d37f281ea77be926))
* **FTR-015:** US-02-TASK-BE-02 — update import paths after test migration ([78630ec](https://github.com/dtlab-tech/ai-toolkit/commit/78630ecb1b8b7eaf21c22038ecded46dd65ca1b2))

## [0.10.1](https://github.com/dtlab-tech/ai-toolkit/compare/v0.10.0...v0.10.1) (2026-08-12)


### Bug Fixes

* **installer:** exclude .claude/scripts/tests from distribution and npm pack ([9ac27c8](https://github.com/dtlab-tech/ai-toolkit/commit/9ac27c8bfe84707f177325afbf71843865a0aa7d))
* **installer:** exclude .claude/scripts/tests from distribution and npm pack ([3489618](https://github.com/dtlab-tech/ai-toolkit/commit/34896181a873daa17495c0682bd11fd529a11330))

## [0.10.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.9.0...v0.10.0) (2026-08-12)


### Features

* **FTR-014:** Atomic Work Breakdown validation pipeline ([59a3be5](https://github.com/dtlab-tech/ai-toolkit/commit/59a3be511238229ca49f280262306b26e5ceb9a0))
* **FTR-014:** INFRA-T01 Create .claude/scripts/ directory structure ([27773ac](https://github.com/dtlab-tech/ai-toolkit/commit/27773ac03d916ddb64acba03e2f9a21985a59886))
* **FTR-014:** INFRA-T02 Define WB JSON schema v2 constants ([52c45d0](https://github.com/dtlab-tech/ai-toolkit/commit/52c45d06576e2a7717f98d056953ae6ad821cc75))
* **FTR-014:** INFRA-T03 Create AC table parser test fixture ([4e6a7a3](https://github.com/dtlab-tech/ai-toolkit/commit/4e6a7a3490f4de53354ac7ae384a00f0e4f98e34))
* **FTR-014:** INFRA-T04 Define WB_WRAPPER_SCHEMA and WB_RENDER_SCHEMA in pm-phase2.js ([b92e81c](https://github.com/dtlab-tech/ai-toolkit/commit/b92e81c348f3ec4fc2b3b8fe14fd6ecdbd60c3fa))
* **FTR-014:** INFRA-T05 Create valid and invalid WB JSON test fixtures ([ea5233c](https://github.com/dtlab-tech/ai-toolkit/commit/ea5233c4b1fccd782682533596ddd4febadd3c29))
* **FTR-014:** INFRA-T06 Extract buildWaves algorithm as shared test utility ([0b2fd25](https://github.com/dtlab-tech/ai-toolkit/commit/0b2fd25bf0d11679b0fef9140bf688b811316f8c))
* **FTR-014:** INFRA-T07 Define duration policy constants in wb-validate.js ([cd6cfee](https://github.com/dtlab-tech/ai-toolkit/commit/cd6cfee7bffb4dfd1d9ebbf1cc4732cc9def6acf))
* **FTR-014:** INFRA-T08 Define wb-validate error catalog constants ([06a9cd8](https://github.com/dtlab-tech/ai-toolkit/commit/06a9cd8d4f4e3583b84ac62ae94138184a8d96b8))
* **FTR-014:** US-01-T01 Update generate-work-breakdown.md to produce schema v2 JSON ([44a9674](https://github.com/dtlab-tech/ai-toolkit/commit/44a9674f897bcb70cbddd11cd9f72f220765e512))
* **FTR-014:** US-01-T02 Generate Work Breakdown JSON for a test feature ([8b1f3ed](https://github.com/dtlab-tech/ai-toolkit/commit/8b1f3ed65cb75350c2f2c181f5a1e8a8a7642a10))
* **FTR-014:** US-01-T03 Verify schema v2 compliance of generated JSON ([afdc774](https://github.com/dtlab-tech/ai-toolkit/commit/afdc774b0fc56466eaddbb462bb1230ad31b7792))
* **FTR-014:** US-02-T01 Implement wb-validate.js entry point and schema version check ([8ff1c30](https://github.com/dtlab-tech/ai-toolkit/commit/8ff1c308934830551c0bae6a1122e68af10dbcd9))
* **FTR-014:** US-02-T02 Implement unique ID and required field validation ([c426adc](https://github.com/dtlab-tech/ai-toolkit/commit/c426adc3796cc0705a40bb8ac34b1b79ca9f85d0))
* **FTR-014:** US-02-T03 Implement task ID format, domain, agentType validation ([a2166f7](https://github.com/dtlab-tech/ai-toolkit/commit/a2166f76a1b9e4f1cd7de0925e9ff20fe6d2cb36))
* **FTR-014:** US-02-T04 Implement task dependency resolution — refs, self-dep, phase consistency ([8fe5906](https://github.com/dtlab-tech/ai-toolkit/commit/8fe59060643a2704ce8aa1bd8a363c8a4a1794ef))
* **FTR-014:** US-02-T05 Implement task cycle detection (DFS gray/black coloring) ([94e18a3](https://github.com/dtlab-tech/ai-toolkit/commit/94e18a342ae025ff7574ee1fd9b038a6de4dea60))
* **FTR-014:** US-02-T06 Implement phase-level dependency projection and cycle detection ([a6e7469](https://github.com/dtlab-tech/ai-toolkit/commit/a6e7469541957a2dab3a3d525a87f060f64b2ecd))
* **FTR-014:** US-02-T07 Implement phase schedulability check (buildWaves) ([6a710a1](https://github.com/dtlab-tech/ai-toolkit/commit/6a710a13c4a4e3132f79f90f9f0d286120e64fb0))
* **FTR-014:** US-02-T08 Implement duration policy checks (four-band classification) ([44a61fb](https://github.com/dtlab-tech/ai-toolkit/commit/44a61fb62370e06eb7ac1f6e20d0b3e2ec628195))
* **FTR-014:** US-02-T09 Implement verification commands, commit subject, grouping rationale checks ([cbd64f0](https://github.com/dtlab-tech/ai-toolkit/commit/cbd64f00331e03ac9582b656c3e75b0921246630))
* **FTR-014:** US-02-T10 Implement AC table parser (Section 3.2 contract) ([317abe4](https://github.com/dtlab-tech/ai-toolkit/commit/317abe4f4a5848370a68d6ad3bae7e8a92755c53))
* **FTR-014:** US-02-T11 Implement AC existence and scope validation (checks 19-20) ([132e97a](https://github.com/dtlab-tech/ai-toolkit/commit/132e97a804175a2d5b2a97cfbc8816031ea81c87))
* **FTR-014:** US-02-T12 Implement AC priority derivation and Must coverage check (check 21) ([6483986](https://github.com/dtlab-tech/ai-toolkit/commit/6483986959a603ba1dc75c321db9b08d8808a2be))
* **FTR-014:** US-02-T13 Implement text field character validation and empty phase detection (checks 22-23) ([d93464e](https://github.com/dtlab-tech/ai-toolkit/commit/d93464e13444e0969a5cb9e58ad0a1c0fc3b865c))
* **FTR-014:** US-02-T14 Implement domain distribution in validator report output ([2d462f0](https://github.com/dtlab-tech/ai-toolkit/commit/2d462f07a00be04275d15608d2916e15b56df44b))
* **FTR-014:** US-02-T15 Add Jest suite for wb-validate checks 1-7 (schema, IDs, fields, format, domain, agentType) ([0affff6](https://github.com/dtlab-tech/ai-toolkit/commit/0affff6d986ab3da1b321e1baae91cc49fa402e1))
* **FTR-014:** US-02-T16 Add Jest suite for wb-validate checks 8-10 (task deps, self-dep, phase consistency) ([17427a2](https://github.com/dtlab-tech/ai-toolkit/commit/17427a2ab900238bf757a11040bb1380dc49fa4e))
* **FTR-014:** US-02-T17 Add Jest suite for wb-validate check 11 (task cycle detection) ([43e06aa](https://github.com/dtlab-tech/ai-toolkit/commit/43e06aa95fc7203be5d5594443d5dd8a891ba71a))
* **FTR-014:** US-02-T18 Add Jest suite for wb-validate checks 12-14 (phase graph, cycles, schedulability) ([a4f710e](https://github.com/dtlab-tech/ai-toolkit/commit/a4f710e6ab996251d98af5006f519a497d7ca850))
* **FTR-014:** US-02-T19 Add Jest suite for wb-validate checks 15-18 (duration policy, commands, commit, rationale) ([3bdfc81](https://github.com/dtlab-tech/ai-toolkit/commit/3bdfc810f4dea82e29493e06fb98e83991d21c9c))
* **FTR-014:** US-02-T20 Add Jest suite for wb-validate checks 19-21 (AC parsing, scope, priority, Must coverage) ([e237c8e](https://github.com/dtlab-tech/ai-toolkit/commit/e237c8e03f83a499e4f265c2f67ed51b629967f2))
* **FTR-014:** US-02-T21 Add Jest suite for wb-validate checks 22-23 and report output contract ([9cbb57a](https://github.com/dtlab-tech/ai-toolkit/commit/9cbb57a5f8d781fb20e84235d8c492032c102893))
* **FTR-014:** US-03-T01 Create validate-work-breakdown-semantic agent definition ([6b34656](https://github.com/dtlab-tech/ai-toolkit/commit/6b3465634632f03f9c79ab27f31a8e842971d66d))
* **FTR-014:** US-03-T02 US-03-T03 Semantic analysis logic and structured output (covered by T01 agent definition) ([762b648](https://github.com/dtlab-tech/ai-toolkit/commit/762b64853d52b42f9535f4531cb4010d66ae4da2))
* **FTR-014:** US-03-T04 Manual semantic validation on test features (7/7 schema checks PASS) ([db6ee3c](https://github.com/dtlab-tech/ai-toolkit/commit/db6ee3cefc698216876f479b5fdbe64120e7e2bf))
* **FTR-014:** US-04-T01 Implement wb-render.js entry point (arg parsing, JSON read, file path setup) ([3d82ca3](https://github.com/dtlab-tech/ai-toolkit/commit/3d82ca3d7427df5e6208c58d1d1625224bcd079f))
* **FTR-014:** US-04-T02 Implement phase-level depends_on aggregation in wb-render.js ([726a756](https://github.com/dtlab-tech/ai-toolkit/commit/726a756cfee589ea9a2879c7f5d2732ccea682c8))
* **FTR-014:** US-04-T03 Implement defensive character stripping and commit message construction ([d9262dc](https://github.com/dtlab-tech/ai-toolkit/commit/d9262dc25866100afe74fe468a963c5034745c9a))
* **FTR-014:** US-04-T04 Implement Markdown output generation in wb-render.js ([2a7a384](https://github.com/dtlab-tech/ai-toolkit/commit/2a7a3842f642cb514e6efd48d94d8f818a3a1414))
* **FTR-014:** US-04-T05 Implement CSV output generation in wb-render.js ([1c2a386](https://github.com/dtlab-tech/ai-toolkit/commit/1c2a386078ae54015048f32b76a3789efa82f03a))
* **FTR-014:** US-04-T06 Tests for Markdown structure, CSV structure, dependency aggregation ([03de433](https://github.com/dtlab-tech/ai-toolkit/commit/03de433b1643751d68abc5dc121715c75872775d))
* **FTR-014:** US-04-T07 Tests for character stripping, commit construction, output file paths ([ace21ba](https://github.com/dtlab-tech/ai-toolkit/commit/ace21ba2f1eff5777254a9174a3f4b2ff0383b97))
* **FTR-014:** US-04-T08 CSV regression test against pm-phase3 parser ([3a83ed5](https://github.com/dtlab-tech/ai-toolkit/commit/3a83ed5a1dd3f9bb8add57e8abc97b8f80303a62))
* **FTR-014:** US-05-T01..T06 Update pm-phase2.js with validation pipeline and gate2_payload ([711b71e](https://github.com/dtlab-tech/ai-toolkit/commit/711b71e8b3d3f78a7cac43841fc9b42625d4749b))
* **FTR-014:** US-05-T07 Update implement-feature SKILL.md Gate 2 presentation with validator results ([e617b3d](https://github.com/dtlab-tech/ai-toolkit/commit/e617b3d28036969adecff78c26df382e871e9ed2))
* **FTR-014:** US-05-T08 Tests for orchestration flow wb-validate to semantic to render ([c1341e2](https://github.com/dtlab-tech/ai-toolkit/commit/c1341e23566d6efaa33c58db368d52fdbbef9fe1))
* **FTR-014:** US-05-T09 Tests for Gate 2 blocking logic and gate2_payload assembly ([8421695](https://github.com/dtlab-tech/ai-toolkit/commit/8421695ff0aeee3f9fd0d01d21cfc863a9344c91))
* **FTR-014:** US-06-T01..T04 Ledger tracking for wb-validate, semantic, wb-render in pm-phase2 ([2f9a9f7](https://github.com/dtlab-tech/ai-toolkit/commit/2f9a9f7ff935314bb591a4d1bb8ea8eaf9ad19bc))
* **FTR-014:** US-07-T01..T02 Add .claude/scripts/ to installer distribution for wb-validate and wb-render ([bcba12a](https://github.com/dtlab-tech/ai-toolkit/commit/bcba12ad340d071b794dd6608318e34dea7e846b))
* **FTR-014:** US-07-T03..T05 Tests for installer script distribution verification ([2bb57bd](https://github.com/dtlab-tech/ai-toolkit/commit/2bb57bd4a918052ed05a421d310ae2124252a6f8))


### Bug Fixes

* **FTR-014:** align warning/split task details field to agentMinutes ([ba7dbf8](https://github.com/dtlab-tech/ai-toolkit/commit/ba7dbf8f8dd5e34f55bc825bdefabdaaf2160eba))
* **FTR-014:** enforce groupingRationale as a required task field in check 4 ([e5cb733](https://github.com/dtlab-tech/ai-toolkit/commit/e5cb7336e91f44c653d979cfeba8f21de3da3d19))
* **FTR-014:** guard wb.phases in checks 22 and 23 against missing/non-array ([32ec505](https://github.com/dtlab-tech/ai-toolkit/commit/32ec50560c5e1fe855ac15bf9d40ec7b0ba3d8ae))
* **FTR-014:** preserve completed_at for skipped ledger entries (I6) ([389f280](https://github.com/dtlab-tech/ai-toolkit/commit/389f280d4ebdfc6a3d694e9c9e43e57042043493))
* **FTR-014:** relax symmetric-wrapping assertion in pm-phase2-source test ([8bc663e](https://github.com/dtlab-tech/ai-toolkit/commit/8bc663ec098d645cf3e6dcdd7793a08e44104784))
* **FTR-014:** use exit(2) for parseAcTable fatal errors (I5) ([1244066](https://github.com/dtlab-tech/ai-toolkit/commit/12440663cf57ddfea523535829ebbb9a66a300fd))

## [0.9.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.8.0...v0.9.0) (2026-08-05)


### Features

* **FTR-020:** add initial documentation for Atomic Work Breakdown, Execution Ledger, and Task Checkpoints and Resume ([c5f724a](https://github.com/dtlab-tech/ai-toolkit/commit/c5f724af068e003d36ec196cdec3502fe0c47333))


### Bug Fixes

* **pm-phase3:** replace require/fs/execSync with agent()-based ledger helpers ([1166d6f](https://github.com/dtlab-tech/ai-toolkit/commit/1166d6f17e913405ea737e74236742569740cd0a))
* **pm-phase3:** replace require/fs/execSync with agent()-based ledger helpers ([bf4077c](https://github.com/dtlab-tech/ai-toolkit/commit/bf4077cca28920876185535aa553ec91c6ffc08b))
* **pm-phase3:** replace require/fs/execSync with agent()-based ledger helpers ([bb4c88d](https://github.com/dtlab-tech/ai-toolkit/commit/bb4c88df20c62db09de327975ab57e045247dc51))
* **workflows:** remove new Date() from all workflow call sites ([343b604](https://github.com/dtlab-tech/ai-toolkit/commit/343b604dba2d4d0b12e5590c1b5323b2a9e888f2))

## [0.8.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.7.0...v0.8.0) (2026-08-04)


### Features

* **FTR-011:** implement shared infrastructure (INFRA) ([718b0eb](https://github.com/dtlab-tech/ai-toolkit/commit/718b0ebe684814028b0457351a40b171ea80a197))
* **FTR-011:** implement US-01 — Implement readManifest() Function ([aad7de1](https://github.com/dtlab-tech/ai-toolkit/commit/aad7de19aa6aaf48578c46eebd3bb236ebb4fadb))
* **FTR-011:** implement US-02 — Implement computeOrphans() Function ([3a70517](https://github.com/dtlab-tech/ai-toolkit/commit/3a705173e649aa7782d036b5790c830c88a1d797))
* **FTR-011:** implement US-03 — Implement moveToTrash() Function ([a6ac7d2](https://github.com/dtlab-tech/ai-toolkit/commit/a6ac7d2d841905bba24f5349a7d763c9f43527e8))
* **FTR-011:** implement US-04 — Implement writeManifest() Function ([dc43ea1](https://github.com/dtlab-tech/ai-toolkit/commit/dc43ea1e35c2e4981876ad5f46b3138890851fcd))
* **FTR-011:** implement US-05 — Integrate Prune Phase into runInstall() and Add UI Display ([bca87ea](https://github.com/dtlab-tech/ai-toolkit/commit/bca87ea8f8843f6a8a07371eaef072b1fc004453))
* **FTR-011:** implement US-06 — Add CI Safety Net — Agent Name-to-Filename Alignment Check ([06db318](https://github.com/dtlab-tech/ai-toolkit/commit/06db3180b4867b611a2793bf2c74e8510e66827c))
* **FTR-011:** Installer Manifest and Orphan Pruning ([764eff4](https://github.com/dtlab-tech/ai-toolkit/commit/764eff4dd3b13ee34e7e4be7159c08168e49fe1d))
* **FTR-011:** update effort and token estimates, add implementation summary, and log completion details ([ce5660d](https://github.com/dtlab-tech/ai-toolkit/commit/ce5660dec691b75bb501bcadb149c2f4eaabdb5a))
* **FTR-012:** implement shared infrastructure (INFRA) ([da14ae1](https://github.com/dtlab-tech/ai-toolkit/commit/da14ae15d19301c47231e73872ecba75f180e739))
* **FTR-012:** implement US-01 — Fresh Installation with Allowlist Opt-In ([803018a](https://github.com/dtlab-tech/ai-toolkit/commit/803018aafe77abb06390849540f7fb214fccbc40))
* **FTR-012:** implement US-02 — Merge Allowlist into Existing Settings ([9855abc](https://github.com/dtlab-tech/ai-toolkit/commit/9855abc940443d4e75b7a1b3340715d8e1403fcf))
* **FTR-012:** implement US-03 — Ask-Beats-Allow Conflict Resolution ([9c51984](https://github.com/dtlab-tech/ai-toolkit/commit/9c5198490824647bac7b1850b09e624d9f00e883))
* **FTR-012:** implement US-04 — Reinstall with Idempotent Merge ([8e9a49f](https://github.com/dtlab-tech/ai-toolkit/commit/8e9a49f69d7bb761a698b2ac7f7a405d5d2d833e))
* **FTR-012:** implement US-05 — .gitignore Creation and Idempotent Update ([20e19de](https://github.com/dtlab-tech/ai-toolkit/commit/20e19de3c38cbbfcd5dd27c8b8b5ab629036b101))
* **FTR-012:** Installer Bash Allowlist ([2deb73e](https://github.com/dtlab-tech/ai-toolkit/commit/2deb73ef4ad4189c6eea1ae46ec0f0dc6ece469e))
* **FTR-012:** mark feature as completed in registry ([ab90d58](https://github.com/dtlab-tech/ai-toolkit/commit/ab90d5878a4091ccaef38863c14634ebd2082623))
* **FTR-013:** add additional agent entries for US-03 and US-04 in ledger ([6f756ed](https://github.com/dtlab-tech/ai-toolkit/commit/6f756edfaa0d75b48809aa3964261efa65fd69f9))
* **FTR-013:** add registry entry and update ledger actuals ([23f5138](https://github.com/dtlab-tech/ai-toolkit/commit/23f513801486c36e95782ea513e15fcfcb755d06))
* **FTR-013:** implement shared infrastructure (INFRA) ([99d564f](https://github.com/dtlab-tech/ai-toolkit/commit/99d564f8ca543b7cd95c5cf1a5687961ef402921))
* **FTR-013:** implement US-01 — Initialize and Track Ledger in define-feature Agent ([ce0b010](https://github.com/dtlab-tech/ai-toolkit/commit/ce0b010afd40e94f9e9e2618eca1fbcc60ede7ae))
* **FTR-013:** implement US-01 — Initialize and Track Ledger in define-feature Agent ([ca84538](https://github.com/dtlab-tech/ai-toolkit/commit/ca84538d6980828313d331e4a07e10bde5cb34c7))
* **FTR-013:** implement US-02 — Track Phase 1 Agent Invocations ([a4e3b10](https://github.com/dtlab-tech/ai-toolkit/commit/a4e3b1001bb0b6201c873c4608c23c94c37ca5e0))
* **FTR-013:** implement US-02 — Track Phase 1 Agent Invocations ([85d86e4](https://github.com/dtlab-tech/ai-toolkit/commit/85d86e406d9ace96b22214de5aef14a6b0cde0b2))
* **FTR-013:** implement US-03 — Track Phase 2 Agent Invocations ([819f3c3](https://github.com/dtlab-tech/ai-toolkit/commit/819f3c33a954ce89bb221461ee21092b9429c085))
* **FTR-013:** implement US-03 — Track Phase 2 Agent Invocations ([7d6f9bb](https://github.com/dtlab-tech/ai-toolkit/commit/7d6f9bba8a794e83a12b31a306e27a5d8505c3f7))
* **FTR-013:** Ledger Pipeline Activity Tracker ([f1bf49a](https://github.com/dtlab-tech/ai-toolkit/commit/f1bf49a4c7496fba8f0c04c5770fe2ad08a6b4ac))
* **pm:** add EUR cost columns to Token-Estimate ([b0faf0d](https://github.com/dtlab-tech/ai-toolkit/commit/b0faf0dc15c40358bf64b55a0a34987be8db19a2))


### Bug Fixes

* **FTR-011:** remediate review issues ([c34d824](https://github.com/dtlab-tech/ai-toolkit/commit/c34d8246fff5548401cb50cc300043679ede4bba))
* **FTR-012:** remediate review issues ([f9ea280](https://github.com/dtlab-tech/ai-toolkit/commit/f9ea280c394a6436fa6a0840f0110b1b620b6025))
* **pm:** commit actuals after write-actuals; restore zero-delta ledger entries on resume ([83bbaec](https://github.com/dtlab-tech/ai-toolkit/commit/83bbaecdbbbbf9aa436af8d56a6e823500868b1b))
* **pm:** correct write-actuals token estimate output ([d45653a](https://github.com/dtlab-tech/ai-toolkit/commit/d45653a2c9f999ec8478836e01128428295fa95a))

## [0.7.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.6.0...v0.7.0) (2026-07-29)


### Features

* **pipeline:** centralized test run + persistent token ledger + validation report fix + smarter define-feature ([c9fad6e](https://github.com/dtlab-tech/ai-toolkit/commit/c9fad6e4e5dfe25823df1d6534b4e597baa97001))
* **pm-phase3:** add centralized test run phase to streamline testing process ([972fac5](https://github.com/dtlab-tech/ai-toolkit/commit/972fac55d0754743859a7d75379a41acd49a890d))
* **pm-phase3:** persist token ledger to disk after every phase ([b6ad681](https://github.com/dtlab-tech/ai-toolkit/commit/b6ad6814770fae31cda60f25298dab9b2739eeaa))

## [0.6.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.5.0...v0.6.0) (2026-07-29)


### Features

* **define-feature:** context ingestion + adaptive grilling; add AGENTS.md ([581b783](https://github.com/dtlab-tech/ai-toolkit/commit/581b783a18626796ae764ce69f658556b83ab490))


### Bug Fixes

* **pipeline:** persist Validation Report + smarter define-feature + AGENTS.md ([a5bae6a](https://github.com/dtlab-tech/ai-toolkit/commit/a5bae6aab65ca78aa5daa08a4a731b7c16051754))
* **pm-phase1:** guarantee Validation Report is persisted to disk ([53e10c0](https://github.com/dtlab-tech/ai-toolkit/commit/53e10c0e8f20021da9408d6b9e0c077142a449ae))

## [0.5.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.4.0...v0.5.0) (2026-07-29)


### Features

* **pm-phase3:** Option C review architecture + estimate format improvements ([b385b3e](https://github.com/dtlab-tech/ai-toolkit/commit/b385b3e35ef9121b8d9008223c77c88291c4173a))

## [0.4.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.3.1...v0.4.0) (2026-07-29)


### Features

* **effort-estimate:** add Est./Actual Human/Agent columns to Per-Phase Breakdown ([696146c](https://github.com/dtlab-tech/ai-toolkit/commit/696146cc583ca13ee18914af19ff4de87a91cb60))
* FTR-010 unit tests, process-log, OPT-02/03/04, remove Matt Pocock dependency ([1f43a4e](https://github.com/dtlab-tech/ai-toolkit/commit/1f43a4e6bf98a4b5821f1a0ae2dac33aca090597))
* **token-estimate:** split tokens into Est./Actual columns in pm-phase2 and pm-phase3 ([d85b6e4](https://github.com/dtlab-tech/ai-toolkit/commit/d85b6e4aa871a934190e1d65995cb8e7e8db4495))


### Bug Fixes

* **pm-phase3:** read CSV as raw string instead of schema-wrapped object ([1737842](https://github.com/dtlab-tech/ai-toolkit/commit/17378422f6a9dc9168a35c7114cdd227e9214ce8))
* **pm-phase3:** remove duplicate const prefix declaration ([85455e8](https://github.com/dtlab-tech/ai-toolkit/commit/85455e83929ccc6274d7d888fd429fc83ad78137))

## [0.3.1](https://github.com/dtlab-tech/ai-toolkit/compare/v0.3.0...v0.3.1) (2026-07-28)


### Bug Fixes

* include README.md in npm package files ([1998d47](https://github.com/dtlab-tech/ai-toolkit/commit/1998d476d23de1c2791af97b3217492b1364a9c8))
* include README.md in npm package files ([f710534](https://github.com/dtlab-tech/ai-toolkit/commit/f71053472afeb87c2a4cd8e8a0b826103c6205f0))

## [0.3.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.2.3...v0.3.0) (2026-07-28)


### Features

* **FTR-010:** add feature docs and delivery artifacts for unit test suite ([0ffd712](https://github.com/dtlab-tech/ai-toolkit/commit/0ffd7123d899655aea4d5acaee5e8b25ce2e1b43))
* **FTR-010:** add token estimate and process log for unit test suite ([ef2f38e](https://github.com/dtlab-tech/ai-toolkit/commit/ef2f38e03d063161f0521ca0c5b54119eff37cb6))
* **FTR-010:** implement shared infrastructure (INFRA) ([dfbc72c](https://github.com/dtlab-tech/ai-toolkit/commit/dfbc72caf0906e5ea0421f079881e6b020d3124c))
* **FTR-010:** implement US-01 — Developer Runs Unit Tests for CLI Functions ([60170aa](https://github.com/dtlab-tech/ai-toolkit/commit/60170aa21f245cbb76a1a201feab53439f4588f3))
* **FTR-010:** implement US-02 and US-03 — coverage report and frontmatter validation ([d939bc2](https://github.com/dtlab-tech/ai-toolkit/commit/d939bc20fe04ab5832e556f7df42a525833de1ab))
* **FTR-010:** implement US-04 — CI Pipeline Test Automation ([466ab0b](https://github.com/dtlab-tech/ai-toolkit/commit/466ab0bf6dc77d53e67304c2fde2a1be06ad1b70))
* **FTR-010:** Unit Test Suite — CLI Logic and Frontmatter Validation ([ad7d012](https://github.com/dtlab-tech/ai-toolkit/commit/ad7d012c7e6ac1cbb339d0249deaf34c2f42ee7a))
* **pm-phase2/3:** generate Work-Breakdown CSV for deterministic phase dispatch ([3ffa25e](https://github.com/dtlab-tech/ai-toolkit/commit/3ffa25ef30fdee6033f045e84a941ef9fc97a0cd))
* **wb-csv:** add depends_on column and parallel wave execution in pm-phase3 ([6939972](https://github.com/dtlab-tech/ai-toolkit/commit/6939972813573a893b070be2770826212172f5c3))


### Bug Fixes

* **pm-phase3:** dispatch specialist agents per US instead of single orchestrator ([bef21c1](https://github.com/dtlab-tech/ai-toolkit/commit/bef21c1e4c1354c29bc9366b959237986a588f91))

## [0.2.3](https://github.com/dtlab-tech/ai-toolkit/compare/v0.2.2...v0.2.3) (2026-07-28)


### Bug Fixes

* **pm-phase2:** generate full Effort-Estimate and Token-Estimate in phase 2 ([f3afbae](https://github.com/dtlab-tech/ai-toolkit/commit/f3afbae8b445632e8d8dd0ba8930d89042e9f3f4))

## [0.2.2](https://github.com/dtlab-tech/ai-toolkit/compare/v0.2.1...v0.2.2) (2026-07-28)


### Bug Fixes

* restore process-log trace across pm-phase1/2/3 workflow scripts ([6748cf9](https://github.com/dtlab-tech/ai-toolkit/commit/6748cf9aab94efc76aa41c6c97cfe9493bc8db92))
* restore process-log trace across pm-phase1/2/3 workflow scripts ([844965a](https://github.com/dtlab-tech/ai-toolkit/commit/844965abe5f0486cc5915819e5879b0486a3e993))

## [0.2.1](https://github.com/dtlab-tech/ai-toolkit/compare/v0.2.0...v0.2.1) (2026-07-27)


### Bug Fixes

* validate-feature-docs always writes report; fix false-positive gap detection ([68caf3e](https://github.com/dtlab-tech/ai-toolkit/commit/68caf3e25214bcb219df1654c4b3ede5cc42eb3b))
* validate-feature-docs always writes report; fix false-positive gap detection in pm-phase1 ([d99fdb3](https://github.com/dtlab-tech/ai-toolkit/commit/d99fdb39be1663539bd0ed7e6ca4facc2c53fd76))

## [0.2.0](https://github.com/dtlab-tech/ai-toolkit/compare/v0.1.7...v0.2.0) (2026-07-27)


### Features

* **FTR-007:** explicit per-agent model assignment ([853eb0f](https://github.com/dtlab-tech/ai-toolkit/commit/853eb0f956a9a1aa64dedac7100fb1ad9eab4b08))
* **FTR-007:** implement US-01 — explicit per-agent model assignment ([0fe5fba](https://github.com/dtlab-tech/ai-toolkit/commit/0fe5fba9b25dc261e840d99d97105dec7c0c9318))
* **FTR-008:** compact instructions block for ~/.claude/CLAUDE.md ([738df59](https://github.com/dtlab-tech/ai-toolkit/commit/738df597e2da3edc04de68462f0e4555b232941d))
* **FTR-008:** implement compact instructions block ([0dab04d](https://github.com/dtlab-tech/ai-toolkit/commit/0dab04d9c14392866c9046eee9e7052a2beac586))
* **FTR-009:** implement shared infrastructure (INFRA) ([31bceb9](https://github.com/dtlab-tech/ai-toolkit/commit/31bceb9788a1f403eea3f2971b87959fa9e33f97))
* **FTR-009:** implement US-01 — Feature Delivery Workflow Scripts ([7f6dd7d](https://github.com/dtlab-tech/ai-toolkit/commit/7f6dd7da8280d9bc6b5b9922bf7f751c1837f8ad))
* **FTR-009:** implement US-02 — Assessment Workflow Scripts ([7b1e668](https://github.com/dtlab-tech/ai-toolkit/commit/7b1e668217f89ef16011fbe253a8e4bfb5714d0c))
* **FTR-009:** rewrite orchestrators as Workflow scripts ([7f63b20](https://github.com/dtlab-tech/ai-toolkit/commit/7f63b209e6f4826115c74189847f68d77dc16ac1))
* release develop → main (FTR-007, FTR-008, FTR-009) ([66c9e05](https://github.com/dtlab-tech/ai-toolkit/commit/66c9e05dde12be03f2c3d2a13eea112103fd6a20))


### Bug Fixes

* **FTR-009:** remediate review issues; update registry ([6aaeeb0](https://github.com/dtlab-tech/ai-toolkit/commit/6aaeeb0465b4d2003e61f33f7c6d0641bc477f9c))
* **FTR-009:** rewrite all 5 workflow scripts with correct Workflow SDK API ([2c6da04](https://github.com/dtlab-tech/ai-toolkit/commit/2c6da041c07a1c233678cd0d64dfeaf66f0674a5))

## 0.1.7 (2026-07-23)


### Features

* add effort estimation and actuals tracking to project manager workflow ([0b81915](https://github.com/dtlab-tech/ai-toolkit/commit/0b819154584c725ccca09a825888aee8f3f5f34f))
* add effort estimation and actuals tracking to project manager workflow ([f9e74ef](https://github.com/dtlab-tech/ai-toolkit/commit/f9e74ef39972e3f0f3b0d3b6e4311d15fa9035cc))
* add GitHub Actions workflow to auto-publish to npm on merge to main ([f8d89ea](https://github.com/dtlab-tech/ai-toolkit/commit/f8d89ea20364796ce699b8228041f7f436ff3bdd))
* add GitHub Actions workflow to auto-publish to npm on merge to main ([abe2c45](https://github.com/dtlab-tech/ai-toolkit/commit/abe2c45336586794267d4ac7faf164cb82758fb6))
* add option to install Matt Pocock's skills during toolkit installation ([441183d](https://github.com/dtlab-tech/ai-toolkit/commit/441183d30214ed6eb570ae41ddf858229276b6d5))
* add option to install Matt Pocock's skills during toolkit installation ([f0d4fa3](https://github.com/dtlab-tech/ai-toolkit/commit/f0d4fa3ff783498d77e5b399d22d5828c8b157a6))
* add pricing documentation for cost estimation and blended cost formula ([91f6392](https://github.com/dtlab-tech/ai-toolkit/commit/91f63926ef2eabd20ad09a186f323d00abba9963))
* add pricing documentation for cost estimation and blended cost formula ([a9361ed](https://github.com/dtlab-tech/ai-toolkit/commit/a9361eda75b2c36d2515df976782af67bba1c4e4))
* Add SWF AI Toolkit with agents, skills, commands, and procedures for software feature delivery ([327a282](https://github.com/dtlab-tech/ai-toolkit/commit/327a2826bf4a147bcf2f993bc3ea254eaa12b18b))
* Add SWF AI Toolkit with agents, skills, commands, and procedures for software feature delivery ([97eb589](https://github.com/dtlab-tech/ai-toolkit/commit/97eb589a2b63a9ea45634c71aaae07d08bc1deaf))
* add version check during toolkit installation and update installed version file ([0e0eeea](https://github.com/dtlab-tech/ai-toolkit/commit/0e0eeea1bafe78e4d5c4214efc1b7acab9799ac8))
* add version check during toolkit installation and update installed version file ([4681ed4](https://github.com/dtlab-tech/ai-toolkit/commit/4681ed445a83c7f3bee5677bb773deaa7b0f86e2))
* assessment pipeline enhancements — token/effort estimation, registry, intervention commands, and Gaia assistant ([0cb512c](https://github.com/dtlab-tech/ai-toolkit/commit/0cb512cfd6d18c38216584ca454ab2077e641762))
* auto-generate CHANGELOG.md on publish via conventional-changelog ([6fdbd69](https://github.com/dtlab-tech/ai-toolkit/commit/6fdbd69c011ad3d568f3070f4c2dcd87092623e9))
* auto-generate CHANGELOG.md on publish via conventional-changelog ([49df865](https://github.com/dtlab-tech/ai-toolkit/commit/49df865633ebcede49f6c879921e775f1945271b))
* Enhance agent descriptions and add completion summaries ([a3aa811](https://github.com/dtlab-tech/ai-toolkit/commit/a3aa81169f102a09c95a46a98aa3b4f82bbb3b31))
* Enhance agent descriptions and add completion summaries ([1b2fe4a](https://github.com/dtlab-tech/ai-toolkit/commit/1b2fe4a2bf1c52107c8605533f2a0cdd85d1afbf))
* enhance file installation process with detailed status reporting and user prompts ([c12ca72](https://github.com/dtlab-tech/ai-toolkit/commit/c12ca72e111ead2f3c53b8846507f61fb572125b))
* enhance file installation process with detailed status reporting and user prompts ([10b56a4](https://github.com/dtlab-tech/ai-toolkit/commit/10b56a4d10455366cfec0690b8e9e428399f845a))
* enhance installation process with version checks and optional Matt Pocock skills installation ([16411e7](https://github.com/dtlab-tech/ai-toolkit/commit/16411e755c6586e8d33bd13b62402b3648e05b9c))
* enhance installation process with version checks and optional Matt Pocock skills installation ([8c1f0ae](https://github.com/dtlab-tech/ai-toolkit/commit/8c1f0ae92828e27b8a7ffb110eb35e27094b7006))
* enhance project manager with feature registry checks for cross-feature analysis ([30eb5e5](https://github.com/dtlab-tech/ai-toolkit/commit/30eb5e50fc16501e9cc38a5b4a8264e3eac96e5d))
* enhance project manager with feature registry checks for cross-feature analysis ([0d44ec3](https://github.com/dtlab-tech/ai-toolkit/commit/0d44ec35caa0460203c7c55d7eacff9320ef681f))
* enhance SWF AI Toolkit guide with detailed introduction and context awareness ([60bb2b8](https://github.com/dtlab-tech/ai-toolkit/commit/60bb2b86f3915f9844b58e7eeb44e88ce3877a4c))
* enhance SWF AI Toolkit guide with detailed introduction and context awareness ([f4ca293](https://github.com/dtlab-tech/ai-toolkit/commit/f4ca2938f6b4103785274018376ac2997e28cfc2))
* enhance token tracking and reporting in project manager and implement feature workflow ([fa873b8](https://github.com/dtlab-tech/ai-toolkit/commit/fa873b82b84bd3b332b44c0e2dd458820defd502))
* enhance token tracking and reporting in project manager and implement feature workflow ([92336ed](https://github.com/dtlab-tech/ai-toolkit/commit/92336edb3b523a5f5ed40d21b6fe38f7024ba322))
* **FTR-001:** add token estimation to assessment pipeline ([2f8a630](https://github.com/dtlab-tech/ai-toolkit/commit/2f8a63077e79c09ac25b2d60c74946fc7d229282))
* **FTR-001:** add token estimation to assessment pipeline ([93879ad](https://github.com/dtlab-tech/ai-toolkit/commit/93879ad00c60e9985424f07c104fa332883a4921))
* **FTR-002:** Add assessment pipeline effort estimation documentation and process log ([873c28f](https://github.com/dtlab-tech/ai-toolkit/commit/873c28f925a820292a1dc68600b1ebf991336903))
* **FTR-002:** Add assessment pipeline effort estimation documentation and process log ([30c891b](https://github.com/dtlab-tech/ai-toolkit/commit/30c891be8e337c63064982413570c1c4ade4d08f))
* **FTR-003:** reduce assessment pipeline to read-only — findings gate replaces remediation gate ([681f6fc](https://github.com/dtlab-tech/ai-toolkit/commit/681f6fc6500514c21f03ae61ee82e788ff65a6c6))
* **FTR-003:** reduce assessment pipeline to read-only — findings gate replaces remediation gate ([918ca26](https://github.com/dtlab-tech/ai-toolkit/commit/918ca2608e25d0ee2aa91b9047d921b7eaa5c021))
* **FTR-004:** generate requirements, tech-spec, validation, and work breakdown docs ([5ba2da7](https://github.com/dtlab-tech/ai-toolkit/commit/5ba2da7bee2e7bde5136874f277f19ad83be8464))
* **FTR-004:** implement INFRA + US-01 through US-03 — assessment registry write logic ([1989e38](https://github.com/dtlab-tech/ai-toolkit/commit/1989e38fc1b0ef5b40ff2e54cc83a2cd49e5c5d3))
* **FTR-004:** implement US-04 through US-06 — test specification ([baad095](https://github.com/dtlab-tech/ai-toolkit/commit/baad09524d8c352330a024fc7a80e89c635c0fc8))
* **FTR-004:** update project-manager token estimates to complete status ([959cc99](https://github.com/dtlab-tech/ai-toolkit/commit/959cc9921d470bfa874c5108f320848718d97c9a))
* **FTR-005:** add /next-intervention and /check-interventions commands ([f744ad2](https://github.com/dtlab-tech/ai-toolkit/commit/f744ad2032abe936feff9ae67ddd863ba86511a1))
* **FTR-006:** add assessment-aware PR description command to enhance context for intervention branches ([3023729](https://github.com/dtlab-tech/ai-toolkit/commit/302372919a2c07de313175c61f51000fcb2c99bc))
* refactor Matt Pocock skills installation checks and simplify version handling ([58d3efd](https://github.com/dtlab-tech/ai-toolkit/commit/58d3efddf35b453cf25de701ed5f4b829d0a1a34))
* refactor Matt Pocock skills installation checks and simplify version handling ([7de059e](https://github.com/dtlab-tech/ai-toolkit/commit/7de059e01fe5d71b75331732a833e00acfbb2a98))
* rename help skill to hi-gaia and introduce Gaia as toolkit assistant ([4c7c6f4](https://github.com/dtlab-tech/ai-toolkit/commit/4c7c6f422c8f97b9e79361faed4c95ed5001322c))
* rename help skill to hi-gaia and introduce Gaia as toolkit assistant ([c45fef0](https://github.com/dtlab-tech/ai-toolkit/commit/c45fef09a475dc795dfbbc12485e1ea01f4776d4))
* update Azure pipeline to dynamically resolve NPM registry URL ([2c6a817](https://github.com/dtlab-tech/ai-toolkit/commit/2c6a81777475f9ed6ad3f9f4b42fe7e7b2ada67e))
* update Azure pipeline to dynamically resolve NPM registry URL ([0f4601f](https://github.com/dtlab-tech/ai-toolkit/commit/0f4601fabb4b885dadc28e3f868feacdb97e474b))
* update Matt Pocock skills check to verify 'grilling' skill presence ([47b0592](https://github.com/dtlab-tech/ai-toolkit/commit/47b0592be0438c2d5152030e95674f0d0c23bf9a))
* update Matt Pocock skills check to verify 'grilling' skill presence ([d92d729](https://github.com/dtlab-tech/ai-toolkit/commit/d92d72946920c1cd9bf29f470a7a95b7bd84a254))
* update package name and installation instructions to reflect new organization ([b67193a](https://github.com/dtlab-tech/ai-toolkit/commit/b67193a630e3bb95cc5b58e4ead1b914cc74b9dc))
* update package name and installation instructions to reflect new organization ([0b09994](https://github.com/dtlab-tech/ai-toolkit/commit/0b09994220a563f1d3d12e5286be4a884af34aab))


### Bug Fixes

* add git tag on publish so conventional-changelog can read commit range ([6d4e427](https://github.com/dtlab-tech/ai-toolkit/commit/6d4e427d068da80d607db6e356cc79ea6e6ded9d))
* add git tag on publish so conventional-changelog can read commit range ([114f558](https://github.com/dtlab-tech/ai-toolkit/commit/114f55871c8e5892b36754cad3ba5d88b082706a))
* correct shell syntax in version bump commit message ([f988609](https://github.com/dtlab-tech/ai-toolkit/commit/f98860994d1cd3c4ef3d9b86aade6155e0ec6408))
* correct shell syntax in version bump commit message ([8e25e16](https://github.com/dtlab-tech/ai-toolkit/commit/8e25e160496125387e4a69707b04c24739008c5c))
* enhance NPM registry resolution by adding ADO_FEED_SCOPE variable ([2ff13e4](https://github.com/dtlab-tech/ai-toolkit/commit/2ff13e44510f507453136b5840d9dfc5c2afc3c5))
* enhance NPM registry resolution by adding ADO_FEED_SCOPE variable ([77b79c6](https://github.com/dtlab-tech/ai-toolkit/commit/77b79c6f1836b71bf96e1b7457d1c1ca28324253))
* **FTR-005:** address review warnings + add gate protocol to CLAUDE.md ([2e64780](https://github.com/dtlab-tech/ai-toolkit/commit/2e647809ba5279c492060dde52ab8134490fc59d))
* pull --rebase before pushing version bump to avoid rejection ([cf751d0](https://github.com/dtlab-tech/ai-toolkit/commit/cf751d0984bdddc683dfc67e378b4f563c6cfbe2))
* pull --rebase before pushing version bump to avoid rejection ([b70c748](https://github.com/dtlab-tech/ai-toolkit/commit/b70c74832f48e9261fbe894542de5977c3bcafa4))
* remove project-specific references and fix stale artifact filenames ([c272354](https://github.com/dtlab-tech/ai-toolkit/commit/c2723549f1a3de4f099b85b44c87603b9c601e72))
* remove project-specific references and fix stale artifact filenames ([1861fb9](https://github.com/dtlab-tech/ai-toolkit/commit/1861fb98708ce8ff8fcae7f5947f4e9dc9ba6937))
* remove run_in_background from PM and assessment-manager — background notifications not delivered to sub-agent contexts ([29a7b97](https://github.com/dtlab-tech/ai-toolkit/commit/29a7b97649ad5798eaf96c5a1acabb214c0c0c96))
* update installation instructions in README for clarity and completeness ([293a2dd](https://github.com/dtlab-tech/ai-toolkit/commit/293a2ddf0bebd386ba799ee24f6465b317897495))
* update installation instructions in README for clarity and completeness ([d682026](https://github.com/dtlab-tech/ai-toolkit/commit/d6820268dc1a60d99e80162e262adaba2974f9f7))
* update package references from [@denistomada](https://github.com/denistomada) to [@fincantieri](https://github.com/fincantieri) in README and installation documentation ([32ad6ae](https://github.com/dtlab-tech/ai-toolkit/commit/32ad6ae24db1719ad3cb1f4eea02bc11494cacd6))
* update package references from [@denistomada](https://github.com/denistomada) to [@fincantieri](https://github.com/fincantieri) in README and installation documentation ([5854119](https://github.com/dtlab-tech/ai-toolkit/commit/585411991604acc06a85ecf5b8a9beffe1ef82a2))
* update package.json to correct author and package name ([53dae47](https://github.com/dtlab-tech/ai-toolkit/commit/53dae47132da53e4fce98fdd683eb7acb4678b5a))
* update package.json to correct author and package name ([81a6b7c](https://github.com/dtlab-tech/ai-toolkit/commit/81a6b7c1ebfe6fab632eb44ddc48c962efc69997))
* update repository URL in package.json and remove publishConfig ([7f3dc15](https://github.com/dtlab-tech/ai-toolkit/commit/7f3dc15df57653bed00b139123396d5d2ba24d3e))
* update repository URL in package.json and remove publishConfig ([b912958](https://github.com/dtlab-tech/ai-toolkit/commit/b9129582804758128f3e9dffdd8cd9302d4e529f))

## 0.1.3 (2026-07-14)
