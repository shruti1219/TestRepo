{
  "content": "import React from 'react';
import { GoogleLogin } from 'react-google-login';
import { GitHubLogin } from 'react-github-login';
import { LinkedIn } from 'react-linkedin-login-oauth2';
import { useSession } from 'next-auth/react';
import { signIn } from '@/lib/api';

/**
 * SocialLogin component
 * This component provides social login functionality for Google, GitHub and LinkedIn.
 * It uses OAuth 2.0 for authentication and integrates with the NextAuth session.
 * 
 * @component
 * @example
 * return (
 *   <SocialLogin />
 * )
 */
const SocialLogin: React.FC = () => {
  const { status } = useSession();

  /**
   * Handle the response from the social login provider.
   * 
   * @param {Object} response - The response object from the social login provider.
   * @param {string} provider - The name of the social login provider.
   */
  const handleSocialLogin = async (response: any, provider: string) => {
    try {
      await signIn(provider, response);
    } catch (error) {
      console.error('Social login error:', error);
    }
  };

  return (
    <div className='flex flex-col space-y-4'>
      <GoogleLogin
        clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}
        buttonText='Login with Google'
        onSuccess={(response) => handleSocialLogin(response, 'google')}
        onFailure={(response) => handleSocialLogin(response, 'google')}
        cookiePolicy={'single_host_origin'}
        className='w-full'
      />
      <GitHubLogin
        clientId={process.env.NEXT_PUBLIC_GITHUB_CLIENT_ID}
        onSuccess={(response) => handleSocialLogin(response, 'github')}
        onFailure={(response) => handleSocialLogin(response, 'github')}
        className='w-full'
      />
      <LinkedIn
        clientId={process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID}
        onFailure={(response) => handleSocialLogin(response, 'linkedin')}
        onSuccess={(response) => handleSocialLogin(response, 'linkedin')}
        redirectUri={`${window.location.origin}/linkedin`}
        className='w-full'
      />
    </div>
  );
};

export default SocialLogin;
",
  "preview": "null",
  "mockup": "null"
}