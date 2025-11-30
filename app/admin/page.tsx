'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Save, Home, Info, BookOpen, Mail, Layout, LogOut } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PageContent {
  id: string;
  page_key: string;
  title: string;
  content: any;
}

export default function AdminPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [pages, setPages] = useState<PageContent[]>([]);
  const [selectedPage, setSelectedPage] = useState<string>('home');

  useEffect(() => {
    checkAdminAndLoadContent();
  }, []);

  async function checkAdminAndLoadContent() {
    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.push('/account');
        return;
      }

      const { data: adminCheck } = await supabase
        .from('admin_users')
        .select('id')
        .eq('id', user.id)
        .maybeSingle();

      if (!adminCheck) {
        router.push('/');
        return;
      }

      setIsAdmin(true);
      await loadPageContent();
    } catch (error) {
      console.error('Error:', error);
      router.push('/');
    } finally {
      setLoading(false);
    }
  }

  async function loadPageContent() {
    const { data, error } = await supabase
      .from('page_content')
      .select('*')
      .order('page_key');

    if (!error && data) {
      setPages(data);
    }
  }

  async function handleSave() {
    setSaving(true);
    try {
      const page = pages.find(p => p.page_key === selectedPage);
      if (!page) return;

      const { error } = await supabase
        .from('page_content')
        .update({ content: page.content })
        .eq('id', page.id);

      if (error) throw error;

      toast({
        title: 'Saved',
        description: 'Page content updated successfully',
      });
    } catch (error) {
      console.error('Error saving:', error);
      toast({
        title: 'Error',
        description: 'Failed to save content',
        variant: 'destructive',
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push('/');
  }

  function updatePageContent(path: string, value: any) {
    setPages(pages.map(page => {
      if (page.page_key === selectedPage) {
        const newContent = { ...page.content };
        const keys = path.split('.');
        let current = newContent;

        for (let i = 0; i < keys.length - 1; i++) {
          current = current[keys[i]];
        }

        current[keys[keys.length - 1]] = value;

        return { ...page, content: newContent };
      }
      return page;
    }));
  }

  const currentPage = pages.find(p => p.page_key === selectedPage);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F7F2] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#285A3C]" />
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#F8F7F2] py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-lora text-4xl font-bold text-[#285A3C] mb-2">
              Admin Dashboard
            </h1>
            <p className="text-[#1A1A1A]">
              Manage website content
            </p>
          </div>
          <Button
            onClick={handleSignOut}
            variant="outline"
            className="border-[#285A3C] text-[#285A3C]"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-[#285A3C]">Page Editor</CardTitle>
            <CardDescription>
              Edit content for different pages on your website
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedPage} onValueChange={setSelectedPage}>
              <TabsList className="grid grid-cols-5 mb-6">
                <TabsTrigger value="home">
                  <Home className="h-4 w-4 mr-2" />
                  Home
                </TabsTrigger>
                <TabsTrigger value="about">
                  <Info className="h-4 w-4 mr-2" />
                  About
                </TabsTrigger>
                <TabsTrigger value="education">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Education
                </TabsTrigger>
                <TabsTrigger value="contact">
                  <Mail className="h-4 w-4 mr-2" />
                  Contact
                </TabsTrigger>
                <TabsTrigger value="footer">
                  <Layout className="h-4 w-4 mr-2" />
                  Footer
                </TabsTrigger>
              </TabsList>

              <TabsContent value="home" className="space-y-4">
                {currentPage && (
                  <>
                    <div>
                      <Label>Hero Title</Label>
                      <Input
                        value={currentPage.content.hero?.title || ''}
                        onChange={(e) => updatePageContent('hero.title', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label>Hero Subtitle</Label>
                      <Input
                        value={currentPage.content.hero?.subtitle || ''}
                        onChange={(e) => updatePageContent('hero.subtitle', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label>Featured Section Title</Label>
                      <Input
                        value={currentPage.content.featured?.title || ''}
                        onChange={(e) => updatePageContent('featured.title', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                  </>
                )}
              </TabsContent>

              <TabsContent value="about" className="space-y-4">
                {currentPage && (
                  <>
                    <div>
                      <Label>Hero Title</Label>
                      <Input
                        value={currentPage.content.hero?.title || ''}
                        onChange={(e) => updatePageContent('hero.title', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label>Story Title</Label>
                      <Input
                        value={currentPage.content.story?.title || ''}
                        onChange={(e) => updatePageContent('story.title', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label>Story Content</Label>
                      <Textarea
                        value={currentPage.content.story?.content || ''}
                        onChange={(e) => updatePageContent('story.content', e.target.value)}
                        className="mt-2 min-h-[120px]"
                      />
                    </div>
                    <div>
                      <Label>Mission Title</Label>
                      <Input
                        value={currentPage.content.mission?.title || ''}
                        onChange={(e) => updatePageContent('mission.title', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label>Mission Content</Label>
                      <Textarea
                        value={currentPage.content.mission?.content || ''}
                        onChange={(e) => updatePageContent('mission.content', e.target.value)}
                        className="mt-2 min-h-[120px]"
                      />
                    </div>
                  </>
                )}
              </TabsContent>

              <TabsContent value="education" className="space-y-4">
                {currentPage && (
                  <>
                    <div>
                      <Label>Hero Title</Label>
                      <Input
                        value={currentPage.content.hero?.title || ''}
                        onChange={(e) => updatePageContent('hero.title', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label>Hero Subtitle</Label>
                      <Input
                        value={currentPage.content.hero?.subtitle || ''}
                        onChange={(e) => updatePageContent('hero.subtitle', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                    <Alert className="bg-blue-50 border-blue-200">
                      <AlertDescription>
                        Education sections are stored as JSON. Use the raw JSON editor below to modify individual sections.
                      </AlertDescription>
                    </Alert>
                    <div>
                      <Label>Content (JSON)</Label>
                      <Textarea
                        value={JSON.stringify(currentPage.content, null, 2)}
                        onChange={(e) => {
                          try {
                            const parsed = JSON.parse(e.target.value);
                            setPages(pages.map(p =>
                              p.page_key === selectedPage ? { ...p, content: parsed } : p
                            ));
                          } catch (err) {
                          }
                        }}
                        className="mt-2 min-h-[300px] font-mono text-sm"
                      />
                    </div>
                  </>
                )}
              </TabsContent>

              <TabsContent value="contact" className="space-y-4">
                {currentPage && (
                  <>
                    <div>
                      <Label>Title</Label>
                      <Input
                        value={currentPage.content.title || ''}
                        onChange={(e) => updatePageContent('title', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Street Address</Label>
                        <Input
                          value={currentPage.content.address?.street || ''}
                          onChange={(e) => updatePageContent('address.street', e.target.value)}
                          className="mt-2"
                        />
                      </div>
                      <div>
                        <Label>City</Label>
                        <Input
                          value={currentPage.content.address?.city || ''}
                          onChange={(e) => updatePageContent('address.city', e.target.value)}
                          className="mt-2"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Phone</Label>
                        <Input
                          value={currentPage.content.phone || ''}
                          onChange={(e) => updatePageContent('phone', e.target.value)}
                          className="mt-2"
                        />
                      </div>
                      <div>
                        <Label>Email</Label>
                        <Input
                          value={currentPage.content.email || ''}
                          onChange={(e) => updatePageContent('email', e.target.value)}
                          className="mt-2"
                        />
                      </div>
                    </div>
                  </>
                )}
              </TabsContent>

              <TabsContent value="footer" className="space-y-4">
                {currentPage && (
                  <>
                    <div>
                      <Label>Description</Label>
                      <Textarea
                        value={currentPage.content.description || ''}
                        onChange={(e) => updatePageContent('description', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label>Copyright Text</Label>
                      <Input
                        value={currentPage.content.copyright || ''}
                        onChange={(e) => updatePageContent('copyright', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                  </>
                )}
              </TabsContent>
            </Tabs>

            <div className="flex justify-end mt-6">
              <Button
                onClick={handleSave}
                disabled={saving}
                className="bg-[#285A3C] hover:bg-[#1f4430]"
              >
                {saving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
