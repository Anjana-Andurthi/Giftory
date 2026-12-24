
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Sparkles,
  Gift,
  Heart,
  PackageCheck,
  Truck,
  WandSparkles,
} from 'lucide-react';

import {
  StepAddToCartPanel,
  StepFinalPreviewPanel,
  StepGreetingCardPanel,
  StepPackagingPanel,
} from '../../components/gift-builder/StepReviewAndSave';

import BuilderStepper from '../../components/gift-builder/BuilderStepper';
import BuilderSummarySidebar from '../../components/gift-builder/BuilderSummarySidebar';
import StepChooseProducts from '../../components/gift-builder/StepChooseProducts';
import StepSelectBox from '../../components/gift-builder/StepSelectBox';
import { BUILDER_STEPS } from '../../data/giftBuilderData';

import { useGiftBuilder } from '../../hooks/useGiftBuilder';
import { useShop } from '../../hooks/useShop';

import './GiftBoxBuilderPage.css';

export default function GiftBoxBuilderPage() {
  const {
    products,
    addCustomBoxToCart,
    saveCustomBoxToWishlist,
  } = useShop();

  const {
    currentStep,
    selectedBox,
    selectedSize,
    selectedProducts,
    packaging,
    greetingCard,
    couponCode,
    totalItemsCount,
    priceBreakdown,
    editingCartItemId,

    setStep,
    selectBox,
    selectSize,
    addProductToBox,
    updateBoxProductQty,
    removeProductFromBox,
    updatePackaging,
    updateGreetingCard,
    applyCoupon,
    clearCoupon,
    resetBuilder,
  } = useGiftBuilder();

  const [savedCustomBoxId, setSavedCustomBoxId] = useState(null);
  const [isAutoAdvancing, setIsAutoAdvancing] = useState(false);

  const workspaceRef = useRef(null);
  const previousStepRef = useRef(currentStep);
  const autoAdvanceTimer = useRef(null);

  // Track actual customer selections.
  const hasChosenBox = useRef(false);
  const hasChosenSize = useRef(false);

  /* =====================================
     AUTOMATIC NAVIGATION
  ===================================== */

  const advanceAutomatically = (step) => {
    if (autoAdvanceTimer.current) {
      clearTimeout(autoAdvanceTimer.current);
    }

    setIsAutoAdvancing(true);

    autoAdvanceTimer.current = setTimeout(() => {
      setSavedCustomBoxId(null);
      setStep(step);
      setIsAutoAdvancing(false);
      autoAdvanceTimer.current = null;
    }, 650);
  };

  /* =====================================
     BOX SELECTION
  ===================================== */

  const handleBoxSelection = (boxId) => {
    if (autoAdvanceTimer.current) {
      clearTimeout(autoAdvanceTimer.current);
      autoAdvanceTimer.current = null;
    }

    setIsAutoAdvancing(false);
    selectBox(boxId);
    hasChosenBox.current = true;

    if (hasChosenSize.current && currentStep === 1) {
      advanceAutomatically(2);
    }
  };

  /* =====================================
     SIZE SELECTION
  ===================================== */

  const handleSizeSelection = (sizeId) => {
    if (autoAdvanceTimer.current) {
      clearTimeout(autoAdvanceTimer.current);
      autoAdvanceTimer.current = null;
    }

    setIsAutoAdvancing(false);
    selectSize(sizeId);
    hasChosenSize.current = true;

    if (hasChosenBox.current && currentStep === 1) {
      advanceAutomatically(2);
    }
  };

  /* =====================================
     SCROLL TO ACTIVE STEP
  ===================================== */

  useEffect(() => {
    if (previousStepRef.current !== currentStep) {
      previousStepRef.current = currentStep;

      workspaceRef.current?.scrollIntoView?.({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, [currentStep]);

  /* =====================================
     CLEANUP TIMER
  ===================================== */

  useEffect(() => {
    return () => {
      if (autoAdvanceTimer.current) {
        clearTimeout(autoAdvanceTimer.current);
      }
    };
  }, []);

  /* =====================================
     MANUAL STEP NAVIGATION
  ===================================== */

  const handleStepSelect = (step) => {
    if (step < 1 || step > 6) return;

    if (autoAdvanceTimer.current) {
      clearTimeout(autoAdvanceTimer.current);
      autoAdvanceTimer.current = null;
    }

    setIsAutoAdvancing(false);
    setSavedCustomBoxId(null);
    setStep(step);
  };

  /* =====================================
     CUSTOM BOX PAYLOAD
  ===================================== */

  const buildCustomBoxPayload = () => ({
    name: `Custom ${selectedBox.name} (${selectedSize.name})`,
    image: selectedBox.image,
    price: priceBreakdown.finalTotal,
    box: selectedBox,
    size: selectedSize,
    items: selectedProducts,
    packaging,
    greetingCard,
    couponCode,
    priceBreakdown,
  });

  /* =====================================
     SAVE TO CART
  ===================================== */

  const handleSaveCustomBox = () => {
    const savedId = addCustomBoxToCart(
      buildCustomBoxPayload(),
      editingCartItemId
    );

    setSavedCustomBoxId(savedId);
  };

  /* =====================================
     SAVE TO WISHLIST
  ===================================== */

  const handleSaveBoxToWishlist = () => {
    const savedId = saveCustomBoxToWishlist(
      buildCustomBoxPayload()
    );

    setSavedCustomBoxId(savedId);
  };

  /* =====================================
     START ANOTHER BOX
  ===================================== */

  const handleStartAnother = () => {
    if (autoAdvanceTimer.current) {
      clearTimeout(autoAdvanceTimer.current);
      autoAdvanceTimer.current = null;
    }

    setSavedCustomBoxId(null);
    setIsAutoAdvancing(false);

    hasChosenBox.current = false;
    hasChosenSize.current = false;

    resetBuilder();

    workspaceRef.current?.scrollIntoView?.({
      behavior: 'smooth',
      block: 'start',
    });
  };

  /* =====================================
     NEXT / PREVIOUS
  ===================================== */

  const handleNextStep = () => {
    if (currentStep < 6) {
      handleStepSelect(currentStep + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      handleStepSelect(currentStep - 1);
    }
  };

  /* =====================================
     HERO ANIMATIONS
  ===================================== */

  const heroVariants = {
    hidden: {
      opacity: 0,
      y: 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
      },
    },
  };

  /* =====================================
     RENDER
  ===================================== */

  return (
    <main className="gift-studio-page">

      {/* LUXURY HERO */}

      <section className="gift-studio-hero">
        <div className="container">

          <motion.div
            className="gift-studio-hero-content"
            variants={heroVariants}
            initial="hidden"
            animate="visible"
          >

            <motion.div
              className="gift-studio-hero-text"
              variants={itemVariants}
            >

              <span className="gift-studio-eyebrow">
                <Sparkles size={14} />
                THE ART OF THOUGHTFUL GIVING
              </span>

              <h1>
                Create a Gift
                <span> Worth Remembering.</span>
              </h1>

              <p>
                Not just a gift. A beautiful collection of
                memories, emotions and little surprises.
                Design your own gift box and make someone
                feel truly special.
              </p>

              <div className="gift-studio-highlights">
                <span>
                  <Gift size={15} />
                  Made by You
                </span>

                <span>
                  <Heart size={15} />
                  Made with Love
                </span>

                <span>
                  <PackageCheck size={15} />
                  Beautifully Packed
                </span>
              </div>

              <motion.button
                className="gift-studio-start-button"
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 12px 28px rgba(84,36,49,0.2)',
                }}
                whileTap={{ scale: 0.96 }}
                onClick={() =>
                  workspaceRef.current?.scrollIntoView?.({
                    behavior: 'smooth',
                    block: 'start',
                  })
                }
              >
                Start Creating
                <WandSparkles size={17} />
              </motion.button>

            </motion.div>

            <motion.div
              className="gift-studio-hero-art"
              variants={itemVariants}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.4 }}
            >

              <div className="gift-studio-art-circle"></div>

              <div className="gift-studio-decoration decoration-one">
                ✦
              </div>

              <div className="gift-studio-decoration decoration-two">
                ✧
              </div>

              <div className="gift-studio-gift">
                <div className="gift-studio-gift-lid">
                  <div className="gift-studio-gift-bow"></div>
                </div>

                <div className="gift-studio-gift-body">
                  <div className="gift-studio-gift-ribbon"></div>
                </div>
              </div>

              <span className="gift-studio-art-caption">
                A LITTLE BOX OF HAPPINESS
              </span>

            </motion.div>

          </motion.div>

        </div>
      </section>

      {/* FEATURES STRIP */}

      <section className="gift-studio-features">
        <div className="container">
          <div className="gift-studio-features-grid">
            <motion.div
              className="gift-studio-feature"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
            >
              <span className="gift-studio-feature-icon"><Gift size={18} /></span>
              <div>
                <strong>Choose Your Box</strong>
                <span>Your style, your choice</span>
              </div>
            </motion.div>

            <motion.div
              className="gift-studio-feature"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
            >
              <span className="gift-studio-feature-icon"><Heart size={18} /></span>
              <div>
                <strong>Add Your Favourites</strong>
                <span>Make it personal</span>
              </div>
            </motion.div>

            <motion.div
              className="gift-studio-feature"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
            >
              <span className="gift-studio-feature-icon"><Sparkles size={18} /></span>
              <div>
                <strong>Personalize It</strong>
                <span>Add a special touch</span>
              </div>
            </motion.div>

            <motion.div
              className="gift-studio-feature"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
            >
              <span className="gift-studio-feature-icon"><Truck size={18} /></span>
              <div>
                <strong>Ready to Surprise</strong>
                <span>Beautifully presented</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BUILDER WORKSPACE */}

      <section
        className="gift-studio-workspace"
        ref={workspaceRef}
      >

        <div className="container">

          <motion.div
            className="gift-studio-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <span>YOUR CREATIVE SPACE</span>

            <h2>
              Let's Build Something Beautiful
            </h2>

            <p>
              Follow each step and create a gift
              that comes straight from the heart.
            </p>

          </motion.div>

          {/* STEP TRACKER */}

          <motion.div
            className="gift-studio-stepper"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >

            <BuilderStepper
              currentStep={currentStep}
              onSelectStep={handleStepSelect}
            />

          </motion.div>

          {/* BUILDER GRID */}

          <div className="builder-layout-grid">

            {/* MAIN WORKSPACE */}

            <div className="gift-studio-main">
              <div className="gift-studio-step-banner">
                <div>
                  <span className="gift-studio-step-kicker">
                    Step {currentStep} of {BUILDER_STEPS.length}
                  </span>
                  <h3 className="gift-studio-step-title">
                    {BUILDER_STEPS.find((s) => s.id === currentStep)?.label}
                  </h3>
                </div>
                <div className="gift-studio-capacity-box">
                  <div className="gift-studio-capacity-meta">
                    <span>Box Capacity</span>
                    <strong>
                      {totalItemsCount}/{selectedSize.maxItems} filled
                    </strong>
                  </div>
                  <div className="gift-studio-capacity-track">
                    <motion.div
                      className="gift-studio-capacity-fill"
                      initial={false}
                      animate={{
                        width: `${Math.min(
                          100,
                          Math.round((totalItemsCount / Math.max(1, selectedSize.maxItems)) * 100)
                        )}%`,
                      }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              </div>

              <AnimatePresence mode="wait">

                <motion.div
                  key={currentStep}
                  className="gift-studio-step-content"

                  initial={{
                    opacity: 0,
                    x: 35,
                    scale: 0.98,
                  }}

                  animate={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                  }}

                  exit={{
                    opacity: 0,
                    x: -25,
                    scale: 0.98,
                  }}

                  transition={{
                    duration: 0.4,
                    ease: 'easeInOut',
                  }}
                >

                  {/* STEP 1 */}

                  {currentStep === 1 && (
                    <StepSelectBox
                      selectedBox={selectedBox}
                      selectedSize={selectedSize}
                      onSelectBox={handleBoxSelection}
                      onSelectSize={handleSizeSelection}
                    />
                  )}

                  {/* STEP 2 */}

                  {currentStep === 2 && (
                    <StepChooseProducts
                      products={products}
                      selectedProducts={selectedProducts}
                      selectedSize={selectedSize}
                      totalItemsCount={totalItemsCount}
                      onAddProduct={addProductToBox}
                      onUpdateQty={updateBoxProductQty}
                      onRemoveProduct={removeProductFromBox}
                    />
                  )}

                  {/* STEP 3 */}

                  {currentStep === 3 && (
                    <StepPackagingPanel
                      selectedBox={selectedBox}
                      selectedSize={selectedSize}
                      packaging={packaging}
                      onUpdatePackaging={updatePackaging}
                    />
                  )}

                  {/* STEP 4 */}

                  {currentStep === 4 && (
                    <StepGreetingCardPanel
                      greetingCard={greetingCard}
                      onUpdateCard={updateGreetingCard}
                    />
                  )}

                  {/* STEP 5 */}

                  {currentStep === 5 && (
                    <StepFinalPreviewPanel
                      selectedBox={selectedBox}
                      selectedSize={selectedSize}
                      selectedProducts={selectedProducts}
                      packaging={packaging}
                      greetingCard={greetingCard}
                      priceBreakdown={priceBreakdown}
                      couponCode={couponCode}
                      onApplyCoupon={applyCoupon}
                      onClearCoupon={clearCoupon}
                      onJumpToStep={handleStepSelect}
                    />
                  )}

                  {/* STEP 6 */}

                  {currentStep === 6 && (
                    <StepAddToCartPanel
                      selectedProducts={selectedProducts}
                      editingCartItemId={editingCartItemId}
                      savedCustomBoxId={savedCustomBoxId}
                      onSaveToCart={handleSaveCustomBox}
                      onSaveToWishlist={handleSaveBoxToWishlist}
                      onStartAnother={handleStartAnother}
                    />
                  )}

                </motion.div>

              </AnimatePresence>

              {/* AUTO ADVANCE MESSAGE */}

              <AnimatePresence>
                {isAutoAdvancing && (
                  <motion.div
                    className="gift-studio-auto-message"

                    initial={{
                      opacity: 0,
                      y: 10,
                    }}

                    animate={{
                      opacity: 1,
                      y: 0,
                    }}

                    exit={{
                      opacity: 0,
                      y: -10,
                    }}
                  >
                    <Sparkles size={16} />
                    Perfect! Moving to the next step...
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            {/* LIVE SUMMARY */}

            <motion.aside
              className="gift-studio-sidebar"

              initial={{
                opacity: 0,
                x: 35,
              }}

              animate={{
                opacity: 1,
                x: 0,
              }}

              transition={{
                duration: 0.7,
              }}
            >

              <BuilderSummarySidebar
                currentStep={currentStep}
                selectedBox={selectedBox}
                selectedSize={selectedSize}
                selectedProducts={selectedProducts}
                packaging={packaging}
                totalItemsCount={totalItemsCount}
                priceBreakdown={priceBreakdown}
                couponCode={couponCode}
                onApplyCoupon={applyCoupon}
                onClearCoupon={clearCoupon}
                onUpdateQty={updateBoxProductQty}
                onRemoveProduct={removeProductFromBox}
                onPrevStep={handlePreviousStep}
                onNextStep={handleNextStep}
                onResetBuilder={handleStartAnother}
              />

            </motion.aside>

          </div>

        </div>
      </section>

    </main>
  );
}
